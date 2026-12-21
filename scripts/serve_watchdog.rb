# frozen_string_literal: true

# Watchdog for `npm run serve` (scripts/serve-local.sh).
#
# `jekyll serve` can stop noticing file changes without printing anything to the terminal:
# its file listener (the Listen gem) can die, and Listen starts only after the first build,
# so edits made during that build are never seen.
# Every few seconds, this script compares the files Jekyll watches with Jekyll's log.
# If a file changed after Jekyll's last rebuild started and Jekyll has been idle since,
#   1. it touches the file, which makes a working listener rebuild, and
#   2. if Jekyll still does not rebuild, it records diagnostics and restarts Jekyll.
#
# Usage: ruby scripts/serve_watchdog.rb SESSION_DIR SOURCE_DIR
#   SESSION_DIR holds jekyll.log (Jekyll's output), jekyll.pid, and restart-requested (written here).
# Settings (environment variables): SERVE_WATCHDOG_INTERVAL (seconds between checks, default 10),
#   SERVE_WATCHDOG_GRACE (seconds of quiet before acting, default 20).

require "find"
require "time"
require "jekyll"
require "jekyll/watcher"

module ServeWatchdog
  ANSI = /\e\[[0-9;]*m/
  # Written by serve-local.sh before each start of Jekyll.
  START_MARKER = /=== serve-local: starting Jekyll at (\d+) ===/
  REGENERATING = /Regenerating: .* changed at (\d{4}-\d\d-\d\d \d\d:\d\d:\d\d)/
  ENABLED = /Auto-regeneration: enabled/
  # Lines that end a rebuild.
  DONE = /\.\.\.done in |Error: /

  module_function

  # Reads Jekyll's log after its latest start and returns one of
  #   { state: :not_started } / { state: :building } / { state: :idle, since_change_at: Time }
  # where since_change_at is when the last rebuild began (or when Jekyll started, if none has).
  def jekyll_state(log_text)
    lines = log_text.gsub(ANSI, "").lines
    start_index = lines.rindex { |l| l =~ START_MARKER }
    return { state: :not_started } unless start_index

    started_at = Time.at(lines[start_index][START_MARKER, 1].to_i)
    lines = lines[start_index..]
    return { state: :building } unless lines.any? { |l| l =~ ENABLED }

    last_event = lines.reverse.find { |l| l =~ REGENERATING || l =~ DONE }
    return { state: :building } if last_event && last_event =~ REGENERATING

    last_regen = lines.reverse.find { |l| l =~ REGENERATING }
    reference = last_regen ? Time.parse(last_regen[REGENERATING, 1]) : started_at
    { state: :idle, since_change_at: reference }
  end

  # The same ignore rules as `jekyll serve`: the site's `exclude` list, _config.yml, _site,
  # and Listen's defaults (.git, log, tmp, editor swap files, ...).
  def silencer(source)
    config = Jekyll.configuration("source" => source, "quiet" => true)
    ignores = Jekyll::Watcher.send(:listen_ignore_paths, config)
    Listen::Silencer.new(ignore: ignores)
  end

  # Watched files changed after `after` and before `before`.
  def changed_files(source, silencer, after:, before:)
    found = []
    Find.find(source) do |path|
      next if path == source

      rel = path.delete_prefix("#{source}/")
      if File.directory?(path)
        Find.prune if File.symlink?(path) || silencer.silenced?("#{rel}/", :dir)
        next
      end
      next if silencer.silenced?(rel, :file)

      mtime = File.mtime(path) rescue next
      found << rel if mtime > after && mtime < before
    end
    found
  end

  def log(message)
    puts "[serve-watchdog #{Time.now.strftime("%H:%M:%S")}] #{message}"
    $stdout.flush
  end

  def diagnostics(pid)
    return "Jekyll process #{pid} is not running." unless pid && File.exist?("/proc/#{pid}")

    threads = Dir["/proc/#{pid}/task/*"].map do |task|
      name = File.read("#{task}/comm").strip rescue "?"
      state = File.read("#{task}/status")[/^State:\s+(.*)$/, 1] rescue "?"
      wchan = File.read("#{task}/wchan") rescue "?"
      "    thread #{File.basename(task)} #{name}: #{state}, waiting in #{wchan}"
    end
    watches = Dir["/proc/#{pid}/fdinfo/*"].sum do |f|
      File.read(f).lines.count { |l| l.start_with?("inotify") } rescue 0
    end
    ["Jekyll process #{pid}: #{watches} inotify watches, #{threads.size} threads", *threads].join("\n")
  end

  def run(session, source)
    interval = Integer(ENV.fetch("SERVE_WATCHDOG_INTERVAL", "10"))
    grace = Integer(ENV.fetch("SERVE_WATCHDOG_GRACE", "20"))
    log_path = File.join(session, "jekyll.log")
    Dir.chdir(source) # Jekyll resolves the default destination (_site) from the working directory.
    silencer = silencer(source)
    nudged = nil # { reference:, at: } after touching files

    loop do
      sleep interval
      next unless File.exist?(log_path)
      # serve-local.sh deletes this file when it starts Jekyll again.
      next if File.exist?(File.join(session, "restart-requested"))

      state = jekyll_state(File.read(log_path))
      next unless state[:state] == :idle

      now = Time.now
      quiet_for = now - File.mtime(log_path)
      next if quiet_for < grace

      reference = state[:since_change_at]
      if nudged && nudged[:reference] == reference
        # Files were touched, and Jekyll has not rebuilt since.
        next if now - nudged[:at] < grace

        pid = File.read(File.join(session, "jekyll.pid")).to_i rescue nil
        log "Jekyll still has not rebuilt, so its file listener has stopped. Restarting Jekyll.\n" \
            "#{diagnostics(pid)}\n" \
            "  Jekyll's output (including any Listen errors) is in #{log_path}."
        File.write(File.join(session, "restart-requested"), now.iso8601)
        begin
          Process.kill("TERM", pid) if pid
        rescue Errno::ESRCH
          # Jekyll has already exited.
        end
        nudged = nil
        next
      end

      # One second of slack: the file that started a rebuild can share its second.
      files = changed_files(source, silencer, after: reference + 1, before: now - grace)
      next if files.empty?

      log "Jekyll has not rebuilt for #{files.size} changed file(s), e.g., #{files.first(3).join(", ")}. " \
          "Touching them to wake its file listener."
      files.each { |f| File.utime(nil, nil, File.join(source, f)) rescue nil }
      nudged = { reference: reference, at: now }
    rescue StandardError => e
      log "check failed: #{e.class}: #{e.message}"
    end
  end
end

ServeWatchdog.run(*ARGV.first(2).map { |p| File.expand_path(p) }) if $PROGRAM_NAME == __FILE__
