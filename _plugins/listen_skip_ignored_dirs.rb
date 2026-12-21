# frozen_string_literal: true

# Keeps `jekyll serve` (and `jekyll build --watch`) from watching ignored folders.
# Builds without watching do not use Listen, so this changes nothing for them.
#
# Jekyll tells its file listener (the Listen gem) to ignore _site, .jekyll-cache, node_modules,
# the `exclude` list, and so on, but on Linux Listen still asks the kernel (inotify) to watch
# every folder in the source and drops the ignored events only after reading them.
# A rebuild writes thousands of files into _site and .jekyll-cache, and their events can fill
# the kernel's event queue (fs.inotify.max_queued_events, 16384 by default).
# Listen then fails with INotify::QueueOverflowError and stops noticing changes.
# This patch watches only the folders that Listen does not ignore, so writes into ignored
# folders never reach the queue.

require "pathname"

module ListenSkipIgnoredDirs
  # Directory events that mean a new folder may need a watch.
  NEW_DIR_FLAGS = %i[create moved_to].freeze

  private

  # Replaces Listen::Adapter::Linux#_configure, which watches `directory` with rb-inotify's
  # :recursive flag (all subfolders, ignored or not).
  def _configure(directory, &callback)
    require "rb-inotify"
    @worker ||= ::INotify::Notifier.new
    root = Pathname.new(directory.to_s)
    flags = options.events - [:recursive]
    watch_tree(root, root.to_s, flags, &callback)
  rescue Errno::ENOSPC
    raise ::Listen::Error::INotifyMaxWatchesExceeded,
          "Unable to monitor directories for changes because iNotify max watches exceeded. " \
          "See #{self.class::README_URL} ."
  end

  # Watches `path` and its subfolders that are not ignored, and folders later created in them.
  def watch_tree(root, path, flags, &callback)
    return if path != root.to_s && ignored_dir?(root, path)

    @worker.watch(path, *flags) do |event|
      callback.call(event)
      if event.flags.include?(:isdir) && !(event.flags & NEW_DIR_FLAGS).empty?
        watch_tree(root, event.absolute_name, flags, &callback)
      end
    end
    Dir.each_child(path) do |name|
      child = File.join(path, name)
      watch_tree(root, child, flags, &callback) if File.directory?(child)
    end
  rescue Errno::ENOENT, Errno::ENOTDIR
    # The folder was deleted or replaced before it could be watched.
  end

  def ignored_dir?(root, path)
    rel = Pathname.new(path).relative_path_from(root).to_s
    # Jekyll's patterns match folders with a trailing slash ("_site/"); Listen's defaults match either.
    config.silencer.silenced?(rel, :dir) || config.silencer.silenced?("#{rel}/", :dir)
  end
end

begin
  require "listen"
  require "listen/adapter/linux"
  Listen::Adapter::Linux.prepend(ListenSkipIgnoredDirs)
rescue LoadError
  # Listen is not in this bundle (e.g., a script that does not watch files).
end
