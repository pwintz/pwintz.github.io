# Records which Lean entries of the Dictionary of Fine Distinctions Paul has reviewed, in _data/reviews.yml.
#
# A Lean entry (a statement and the text that explains it; see collections/README.md) is shown on the live site
# only after it is reviewed. The file keeps a fingerprint of each reviewed entry, so an entry whose statement,
# text, or Mathlib links change afterward counts as unreviewed again (see "Reviews" in
# _plugins/dictionary_lean.rb, which computes the same fingerprints).
#
# Usage (from the repository's root; `npm run review:lean -- ...` runs the same):
#   ruby scripts/review_lean.rb                 Lists the pages with unreviewed Lean entries.
#   ruby scripts/review_lean.rb PAGE...         Shows each unreviewed entry of the pages and asks whether to
#                                               mark it reviewed.
#   ruby scripts/review_lean.rb --all PAGE...   Marks every entry of the pages reviewed, without asking (after
#                                               reading them on the site, in a build with --unpublished).
#   ruby scripts/review_lean.rb --unmark PAGE...  Marks every entry of the pages unreviewed.
#
# PAGE is a definition's or an example's file, such as collections/_definitions/metric.md. Running the script
# on a page also drops the records of entries that the page no longer has.

require "date"
require "yaml"

# The plugin's generator subclasses Jekyll::Generator; a stand-in is enough to load it without Jekyll.
unless defined?(Jekyll::Generator)
  module Jekyll
    class Generator
      def self.safe(*); end
      def self.priority(*); end
    end
  end
end
require_relative "../_plugins/dictionary_lean"

module ReviewLean
  ROOT = File.expand_path("..", __dir__)
  REVIEWS_PATH = File.join(ROOT, DictionaryLean::REVIEWS_FILE)
  PAGE_GLOBS = ["collections/_definitions/*.md", "collections/_examples/*.md"].freeze

  HEADER = <<~TEXT
    # Fingerprints of the Lean entries of dictionary pages that Paul has reviewed, by page and entry.
    # Written by scripts/review_lean.rb (npm run review:lean); see "Reviews" in _plugins/dictionary_lean.rb.
    # An entry whose fingerprint does not match (because it changed after its review) counts as unreviewed.
  TEXT

  module_function

  def front_matter(path)
    text = File.read(path, encoding: "UTF-8")
    match = text.match(/\A---\s*\n(.*?)\n---\s*$/m)
    match ? (YAML.safe_load(match[1], permitted_classes: [Date, Time], aliases: true) || {}) : {}
  end

  # The page's Lean entries: [{ key:, fingerprint:, name:, code:, entry: }], or [] when it has none.
  def entries(path)
    data = front_matter(path)
    file = data["lean_file"]
    groups = data["lean"]
    return [] unless file && groups.is_a?(Hash)

    lean_path = File.join(ROOT, DictionaryLean::LEAN_ROOT, DictionaryLean::SOURCE_DIR, "#{file}.lean")
    source = File.exist?(lean_path) ? File.read(lean_path, encoding: "UTF-8") : ""
    groups.flat_map do |group_key, list|
      Array(list).each_with_index.map do |entry, index|
        code = entry["name"] && DictionaryLean.statement(source, entry["name"])
        { key: DictionaryLean.review_key(group_key, entry, index),
          fingerprint: DictionaryLean.fingerprint(code, entry), code: code, entry: entry }
      end
    end
  end

  def relative(path)
    File.expand_path(path).delete_prefix("#{ROOT}/")
  end

  def load_reviews
    File.exist?(REVIEWS_PATH) ? (YAML.safe_load(File.read(REVIEWS_PATH, encoding: "UTF-8")) || {}) : {}
  end

  def save_reviews(reviews)
    pages = reviews.reject { |_, keys| keys.nil? || keys.empty? }.sort.to_h { |page, keys| [page, keys.sort.to_h] }
    body = pages.empty? ? "{}\n" : YAML.dump(pages).delete_prefix("---\n")
    File.write(REVIEWS_PATH, HEADER + body)
  end

  def unreviewed(reviews, page, list)
    list.reject { |e| DictionaryLean.reviewed?(reviews, page, e[:key], e[:fingerprint]) }
  end

  def status(reviews)
    pages = PAGE_GLOBS.flat_map { |glob| Dir[File.join(ROOT, glob)] }.sort
    total = 0
    pages.each do |path|
      page = relative(path)
      list = entries(path)
      next if list.empty?

      missing = unreviewed(reviews, page, list)
      next if missing.empty?

      total += missing.size
      puts "#{page}: #{missing.size} of #{list.size} not reviewed"
    end
    puts(total.zero? ? "Every Lean entry is reviewed." : "#{total} Lean entries not reviewed.")
  end

  def show(page, item)
    entry = item[:entry]
    changed = item[:previous] ? " (changed since its review)" : ""
    puts "", "== #{page}: #{item[:key]}#{changed}", ""
    puts item[:code], "" if item[:code]
    puts "Mathlib: #{Array(entry['mathlib']).join(', ')}", "" unless Array(entry["mathlib"]).empty?
    puts entry["text"].to_s
    puts ""
  end

  def run(args)
    mode = :ask
    mode = :all if args.delete("--all")
    mode = :unmark if args.delete("--unmark")
    reviews = load_reviews
    return status(reviews) if args.empty?

    quit = false
    args.each do |arg|
      break if quit
      abort "#{arg} does not exist" unless File.exist?(arg)
      page = relative(arg)
      list = entries(arg)
      keys = list.to_h { |e| [e[:key], e[:fingerprint]] }
      recorded = (reviews[page] || {}).select { |key, _| keys.key?(key) } # Drops entries the page no longer has.
      case mode
      when :all then recorded = keys.dup
      when :unmark then recorded = {}
      else
        missing = unreviewed({ page => recorded }, page, list)
        puts "#{page}: every Lean entry is reviewed." if missing.empty?
        missing.each do |item|
          show(page, item.merge(previous: recorded.key?(item[:key])))
          print "Reviewed? [y]es, [n]o, [q]uit: "
          answer = $stdin.gets.to_s.strip.downcase
          (quit = true) && break if answer.start_with?("q")

          recorded[item[:key]] = item[:fingerprint] if answer.start_with?("y")
        end
      end
      reviews[page] = recorded
      reviewed = list.count { |e| recorded[e[:key]] == e[:fingerprint] }
      puts "#{page}: #{reviewed} of #{list.size} Lean entries reviewed."
    end
    save_reviews(reviews)
  end
end

ReviewLean.run(ARGV.dup) if $PROGRAM_NAME == __FILE__
