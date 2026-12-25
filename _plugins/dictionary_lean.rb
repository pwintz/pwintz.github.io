# Lean sections of the Dictionary of Fine Distinctions.
#
# A definition or an example can list Lean statements, each followed by an explanation, in its front matter:
#
#   lean_file: Definitions/Subset          # lean/PwintzLean/Dictionary/Definitions/Subset.lean
#   lean:
#     elementary:                          # For a definition, a level id; for an example, a term's slug, or
#                                          # `example` for the Lean definitions of the example's objects.
#       - name: IsSubsetOf                 # (Optional) A declaration in the Lean file.
#         mathlib: [Set.Subset]            # (Optional) Mathlib declarations, linked to Mathlib's documentation.
#         text: |-                         # Why the statement says the same thing as the text (Markdown).
#           ...
#
# This generator copies each named statement out of the Lean file, so that the page shows exactly what Lean
# checks: a definition in full, and a theorem without its proof. It highlights the code, picks the entries of
# _data/lean_notation.yml that the statements use, and stores everything in the page's `lean_view` for
# _includes/dictionary-lean.html. It warns when a file or a name is missing, when a file contains `sorry`, and
# when a file is not imported by lean/PwintzLean.lean (so `lake build` would not check it).
#
# The rules for writing the Lean files are in lean/README.md, and the front matter is described in
# collections/README.md.

require "uri"

module DictionaryLean
  LEAN_ROOT = "lean"
  SOURCE_DIR = "PwintzLean/Dictionary"
  DEFAULT_SOURCE_URL = "https://github.com/pwintz/pwintz.github.io/blob/main/lean"

  # A declaration's first line: optional attributes and modifiers, the keyword, and the name.
  DECLARATION = /\A(?:@\[[^\]]*\]\s*)?(?:(?:private|protected|noncomputable|partial|unsafe|nonrec)\s+)*
                 (def|abbrev|theorem|lemma|instance|structure|inductive|class)\s+([^\s(\[{⦃:]+)/x

  # Declarations shown without their proofs.
  STATEMENT_ONLY = %w[theorem lemma].freeze

  OPENING = "([{⟨⦃".freeze
  CLOSING = ")]}⟩⦄".freeze

  # The source of the top-level declaration `name`, or nil. A declaration ends at the first blank line or the
  # first line that is not indented. A theorem stops before the `:=` that starts its proof.
  def self.statement(source, name)
    lines = source.lines.map(&:chomp)
    start = lines.index { |line| (match = DECLARATION.match(line)) && match[2] == name }
    return nil unless start

    keyword = DECLARATION.match(lines[start])[1]
    body = [lines[start].sub(/\A@\[[^\]]*\]\s*/, "")]
    lines[(start + 1)..].each do |line|
      break if line.strip.empty? || !line.start_with?(" ", "\t")

      body << line
    end
    text = body.join("\n")
    text = before_proof(text) if STATEMENT_ONLY.include?(keyword)
    text.rstrip
  end

  # The text before the first `:=` that is not inside brackets.
  def self.before_proof(text)
    depth = 0
    text.each_char.with_index do |char, i|
      if OPENING.include?(char)
        depth += 1
      elsif CLOSING.include?(char)
        depth -= 1
      elsif depth.zero? && char == ":" && text[i + 1] == "="
        return text[0...i]
      end
    end
    text
  end

  # Whether the Lean source uses `sorry` outside comments.
  def self.uses_sorry?(source)
    source.gsub(%r{/-.*?-/}m, "").gsub(/--.*$/, "").match?(/\bsorry\b/)
  end

  # The glossary entries whose `match` (a regular expression) matches one of the codes, in glossary order.
  def self.notation(codes, glossary)
    glossary.select do |entry|
      pattern = Regexp.new(entry["match"].to_s)
      codes.any? { |code| pattern.match?(code) }
    end
  end

  # The keys in the given order, followed by keys that the order does not list.
  def self.ordered_keys(keys, order)
    order.select { |key| keys.include?(key) } + (keys - order)
  end

  # On an example page, the group of the Lean definitions of the example's objects (such as its function).
  EXAMPLE_KEY = "example"
  EXAMPLE_HEADING = "The example"

  # The group keys of an example page, in the order they are shown: the example's objects, then the terms of
  # its values, its `is` verdicts, and its `is_not` verdicts, as on the page.
  def self.example_keys(data)
    terms = (data["values"] || {}).keys + Array(data["is"]) + Array(data["is_not"])
    ([EXAMPLE_KEY] + terms).uniq
  end

  def self.mathlib_url(name)
    "https://leanprover-community.github.io/mathlib4_docs/find/?pattern=#{URI.encode_www_form_component(name)}#doc"
  end

  def self.source_url(base, file)
    "#{base.chomp('/')}/#{SOURCE_DIR}/#{file}.lean"
  end

  # "leanprover/lean4:v4.38.0-rc2" -> "v4.38.0-rc2"
  def self.toolchain_version(text)
    text.strip.split(":").last
  end

  # Whether the root module (lean/PwintzLean.lean) imports the file, so that `lake build` checks it.
  def self.imported?(root_source, file)
    module_name = "#{SOURCE_DIR}/#{file}".tr("/", ".")
    root_source.match?(/^import #{Regexp.escape(module_name)}$/)
  end

  # Lean code as highlighted HTML, in the same markup that kramdown gives a ```lean block.
  def self.highlight(code)
    require "rouge"
    html = Rouge::Formatters::HTML.new.format(Rouge::Lexers::Lean.new.lex(code))
    %(<div class="language-lean highlighter-rouge"><div class="highlight"><pre class="highlight"><code>#{html}</code></pre></div></div>)
  end

  class Generator < Jekyll::Generator
    safe true
    priority :low

    def generate(site)
      @site = site
      @glossary = site.data["lean_notation"] || []
      root = File.join(site.source, LEAN_ROOT)
      @root_source = read(File.join(root, "PwintzLean.lean")) || ""
      toolchain = read(File.join(root, "lean-toolchain"))
      @toolchain = toolchain && DictionaryLean.toolchain_version(toolchain)
      @source_base = site.config["lean_source_url"] || DEFAULT_SOURCE_URL

      definitions = site.collections["definitions"]&.docs || []
      examples = site.collections["examples"]&.docs || []
      @definitions_by_slug = definitions.to_h { |doc| [doc.basename_without_ext, doc] }
      levels = site.data["definition_levels"] || []
      level_names = levels.to_h { |level| [level["id"], level["name"]] }

      definitions.each do |doc|
        prepare(doc, levels.map { |level| level["id"] }) { |key| { "heading" => level_names[key] || key } }
      end
      examples.each do |doc|
        prepare(doc, DictionaryLean.example_keys(doc.data)) do |key|
          next { "heading" => EXAMPLE_HEADING } if key == EXAMPLE_KEY

          definition = @definitions_by_slug[key]
          heading = definition ? (definition.data["term"] || definition.data["title"]) : key.tr("_", " ")
          { "heading" => heading, "url" => definition&.url }
        end
      end
    end

    private

    def read(path)
      File.exist?(path) ? File.read(path, encoding: "UTF-8") : nil
    end

    def warn(doc, message)
      Jekyll.logger.warn "Dictionary Lean:", "#{doc.relative_path}: #{message}"
    end

    # Stores the page's Lean section in doc.data["lean_view"]. `order` lists the allowed group keys (level ids
    # or term slugs) in the order they are shown; the block gives a key's heading and link.
    def prepare(doc, order)
      file = doc.data["lean_file"]
      groups = doc.data["lean"]
      return unless file || groups
      return warn(doc, "has `lean` but no `lean_file`, or `lean_file` but no `lean`") unless file && groups.is_a?(Hash)

      path = File.join(LEAN_ROOT, SOURCE_DIR, "#{file}.lean")
      source = read(File.join(@site.source, path))
      return warn(doc, "#{path} does not exist") unless source

      warn(doc, "#{path} contains `sorry`") if DictionaryLean.uses_sorry?(source)
      warn(doc, "#{path} is not imported by lean/PwintzLean.lean, so `lake build` does not check it") unless DictionaryLean.imported?(@root_source, file)
      (groups.keys - order).each { |key| warn(doc, "`lean` has `#{key}`, which is not one of #{order.join(', ')}") }

      codes = []
      view_groups = DictionaryLean.ordered_keys(groups.keys, order).map do |key|
        entries = Array(groups[key]).map do |entry|
          code = nil
          if entry["name"]
            code = DictionaryLean.statement(source, entry["name"])
            warn(doc, "#{path} has no top-level declaration `#{entry['name']}`") unless code
          end
          warn(doc, "an entry under `#{key}` has no `text`") unless entry["text"]
          codes << code if code
          {
            "code_html" => code && DictionaryLean.highlight(code),
            "mathlib" => Array(entry["mathlib"]).map { |name| { "name" => name, "url" => DictionaryLean.mathlib_url(name) } },
            "text" => entry["text"]
          }
        end
        { "key" => key, "entries" => entries }.merge(yield(key))
      end

      doc.data["lean_view"] = {
        "groups" => view_groups,
        "notation" => DictionaryLean.notation(codes, @glossary),
        "file" => "#{file}.lean",
        "source_url" => DictionaryLean.source_url(@source_base, file),
        "toolchain" => @toolchain
      }
    end
  end
end
