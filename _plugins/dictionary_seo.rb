# Search-engine titles and descriptions for the pages of the Dictionary of Fine Distinctions.
#
# Without this, every definition page has the site's description ("Website of Paul Wintz.") as its meta description,
# which search engines show under the link, and its bare title as the page title. For each definition, this sets:
#   seo_title:       The title with what the page offers, such as "Disjoint Union: Definition, Examples, and
#                    Interactive Figure". A `seo_title` in the front matter is kept.
#   seo_description: The text of the lowest level (the most readable one), as plain text with the math in Unicode
#                    (A ⊔ B = ({1} × A) ∪ ({2} × B)), cut at a sentence or word boundary to about 155 characters.
#                    A `description` in the front matter takes precedence (see _includes/seo.html).
# A synonym page uses the description of its canonical definition.
#
# The math conversion handles the TeX that the dictionary's lowest levels use; a sentence whose math it can't
# convert (a command is left over) is left out of the description.

module DictionarySeo
  LEVELS = %w[elementary high-school undergraduate graduate].freeze
  MAX_LENGTH = 155

  SYMBOLS = {
    "sqcup" => "⊔", "bigsqcup" => "⨆", "cup" => "∪", "bigcup" => "⋃", "cap" => "∩", "bigcap" => "⋂",
    "times" => "×", "in" => "∈", "notin" => "∉", "ni" => "∋", "subset" => "⊂", "subseteq" => "⊆", "supset" => "⊃",
    "supseteq" => "⊇", "emptyset" => "∅", "varnothing" => "∅", "setminus" => "∖", "setdiff" => "∖",
    "to" => "→", "rightarrow" => "→", "leftarrow" => "←", "mapsto" => "↦", "Rightarrow" => "⇒", "implies" => "⇒",
    "Leftarrow" => "⇐", "iff" => "⇔", "Leftrightarrow" => "⇔", "hookrightarrow" => "↪", "rightrightarrows" => "⇉",
    "leq" => "≤", "le" => "≤", "geq" => "≥", "ge" => "≥", "neq" => "≠", "ne" => "≠", "approx" => "≈",
    "equiv" => "≡", "sim" => "∼", "simeq" => "≃", "cong" => "≅", "propto" => "∝", "ll" => "≪", "gg" => "≫",
    "infty" => "∞", "cdot" => "·", "cdots" => "⋯", "ldots" => "…", "dots" => "…", "vdots" => "⋮", "pm" => "±",
    "mp" => "∓", "partial" => "∂", "nabla" => "∇", "sum" => "∑", "prod" => "∏", "int" => "∫", "oint" => "∮",
    "forall" => "∀", "exists" => "∃", "neg" => "¬", "lnot" => "¬", "land" => "∧", "wedge" => "∧", "lor" => "∨",
    "vee" => "∨", "circ" => "∘", "ast" => "∗", "star" => "⋆", "mid" => "|", "vert" => "|", "lvert" => "|",
    "rvert" => "|", "Vert" => "‖", "lVert" => "‖", "rVert" => "‖", "langle" => "⟨", "rangle" => "⟩",
    "prime" => "′", "%" => "%", "&" => "&", "downarrow" => "↓", "uparrow" => "↑", "ddots" => "⋱",
    "div" => "÷", "succ" => "≻", "prec" => "≺", "\\" => " ", "top" => "⊤", "intercal" => "⊤", "perp" => "⊥", "parallel" => "∥", "otimes" => "⊗", "oplus" => "⊕", "dagger" => "†",
    "suchthat" => "|", "colon" => ":", "lbrace" => "{", "rbrace" => "}", "{" => "{", "}" => "}", "|" => "‖",
    "," => " ", ";" => " ", ":" => " ", "!" => "", " " => " ", "quad" => " ", "qquad" => " ",
    "alpha" => "α", "beta" => "β", "gamma" => "γ", "delta" => "δ", "epsilon" => "ϵ", "varepsilon" => "ε",
    "zeta" => "ζ", "eta" => "η", "theta" => "θ", "vartheta" => "ϑ", "iota" => "ι", "kappa" => "κ", "lambda" => "λ",
    "mu" => "μ", "nu" => "ν", "xi" => "ξ", "pi" => "π", "rho" => "ρ", "sigma" => "σ", "tau" => "τ",
    "upsilon" => "υ", "phi" => "ϕ", "varphi" => "φ", "chi" => "χ", "psi" => "ψ", "omega" => "ω",
    "Gamma" => "Γ", "Delta" => "Δ", "Theta" => "Θ", "Lambda" => "Λ", "Xi" => "Ξ", "Pi" => "Π", "Sigma" => "Σ",
    "Phi" => "Φ", "Psi" => "Ψ", "Omega" => "Ω", "ell" => "ℓ",
    "reals" => "ℝ", "realsn" => "ℝⁿ", "realsm" => "ℝᵐ", "nats" => "ℕ", "integers" => "ℤ", "rationals" => "ℚ",
    "complexes" => "ℂ", "invs" => "⁻¹",
  }.freeze
  # Commands that are dropped, keeping what follows them.
  DROPPED = %w[left right middle bigl bigr Bigl Bigr big Big displaystyle textstyle limits nolimits mathrel mathop
               mathbin mathord].freeze
  # Operator names, written as words.
  OPERATORS = %w[limsup liminf det dim ker lim max min sup inf sin cos tan exp log ln arg deg gcd Pr].freeze
  # Commands with one argument whose text is kept as it is.
  PLAIN = %w[text textrm textit mathrm mathit mathbf mathsf boldsymbol operatorname mathnormal].freeze
  # Accents, as Unicode combining characters after the letter.
  ACCENTS = { "dot" => "̇", "ddot" => "̈", "hat" => "̂", "widehat" => "̂", "bar" => "̄",
              "overline" => "̅", "tilde" => "̃", "widetilde" => "̃", "vec" => "⃗" }.freeze
  # Script (\mathcal) and Fraktur (\mathfrak) capitals, and Fraktur small letters, where Unicode has them outside
  # the run of Mathematical Alphanumeric Symbols.
  SCRIPT_EXCEPTIONS = { "B" => "ℬ", "E" => "ℰ", "F" => "ℱ", "H" => "ℋ", "I" => "ℐ", "L" => "ℒ", "M" => "ℳ",
                        "R" => "ℛ" }.freeze
  FRAKTUR_EXCEPTIONS = { "C" => "ℭ", "H" => "ℌ", "I" => "ℑ", "R" => "ℜ", "Z" => "ℨ" }.freeze
  DOUBLE_STRUCK = { "R" => "ℝ", "N" => "ℕ", "Z" => "ℤ", "Q" => "ℚ", "C" => "ℂ", "P" => "ℙ", "E" => "𝔼" }.freeze
  SUPERSCRIPTS = { "0" => "⁰", "1" => "¹", "2" => "²", "3" => "³", "4" => "⁴", "5" => "⁵", "6" => "⁶", "7" => "⁷",
                   "8" => "⁸", "9" => "⁹", "+" => "⁺", "-" => "⁻", "−" => "⁻", "=" => "⁼", "(" => "⁽", ")" => "⁾",
                   "n" => "ⁿ", "i" => "ⁱ", "m" => "ᵐ", "k" => "ᵏ", "T" => "ᵀ", "⊤" => "ᵀ", "′" => "′", "∗" => "*", "*" => "*",
                   "x" => "ˣ", "t" => "ᵗ", "j" => "ʲ", "a" => "ᵃ", "b" => "ᵇ", "c" => "ᶜ", "d" => "ᵈ", "e" => "ᵉ" }.freeze
  SUBSCRIPTS = { "0" => "₀", "1" => "₁", "2" => "₂", "3" => "₃", "4" => "₄", "5" => "₅", "6" => "₆", "7" => "₇",
                 "8" => "₈", "9" => "₉", "+" => "₊", "-" => "₋", "−" => "₋", "=" => "₌", "(" => "₍", ")" => "₎",
                 "a" => "ₐ", "e" => "ₑ", "h" => "ₕ", "i" => "ᵢ", "j" => "ⱼ", "k" => "ₖ", "l" => "ₗ", "m" => "ₘ",
                 "n" => "ₙ", "o" => "ₒ", "p" => "ₚ", "r" => "ᵣ", "s" => "ₛ", "t" => "ₜ", "u" => "ᵤ", "v" => "ᵥ",
                 "x" => "ₓ" }.freeze

  # The reader-selectable macros (_data/notation.yml), each with its default TeX and number of arguments.
  def self.notation_macros(site)
    macros = {}
    (site.data["notation"] || []).each do |item|
      option = (item["options"] || []).find { |o| o["id"] == item["default"] } || item["options"]&.first
      next unless option && item["macro"]

      tex = option["tex"].to_s
      args = item["args"].to_i
      macros[item["macro"]] = [tex, args]
      macros["#{item['macro']}Of"] = [option["tex_of"] || tex.sub(/ #1\z/, "(#1)"), args] if args == 1
    end
    macros.merge(
      "setdef" => ['\{#1\}', 1], "norm" => ['\lVert #1 \rVert', 1], "abs" => ['\lvert #1 \rvert', 1],
      "ip" => ['\langle #1, #2 \rangle', 2], "dom" => ['\operatorname{dom}', 0], "calE" => ['\mathcal{E}', 0],
      "dx" => ['\diff{x}', 0], "dy" => ['\diff{y}', 0], "dz" => ['\diff{z}', 0], "dt" => ['\diff{t}', 0]
    )
  end

  # The TeX group that starts at index i of s ({...} or a single character or command), and the index after it.
  def self.group(s, i)
    i += 1 while i < s.length && s[i] == " "
    return ["", i] if i >= s.length

    if s[i] == "{"
      depth = 0
      j = i
      while j < s.length
        if s[j] == "\\"
          j += 2
          next
        end
        depth += 1 if s[j] == "{"
        depth -= 1 if s[j] == "}"
        return [s[(i + 1)...j], j + 1] if depth.zero?

        j += 1
      end
      [s[(i + 1)..], s.length]
    elsif s[i] == "\\"
      name = s[(i + 1)..][/\A([A-Za-z]+|.)/].to_s
      ["\\#{name}", i + 1 + name.length]
    else
      [s[i], i + 1]
    end
  end

  # Expands the macros (repeatedly, as macros use others) in TeX.
  def self.expand(tex, macros)
    5.times do
      changed = false
      out = +""
      i = 0
      while i < tex.length
        if tex[i] == "\\" && (name = tex[(i + 1)..][/\A[A-Za-z]+/]) && macros.key?(name)
          body, args = macros[name]
          j = i + 1 + name.length
          values = Array.new(args) do
            value, j = group(tex, j)
            value
          end
          out << " " << values.each_with_index.reduce(body) { |b, (v, n)| b.gsub("##{n + 1}", v) } << " "
          i = j
          changed = true
        else
          out << tex[i]
          i += 1
        end
      end
      tex = out
      break unless changed
    end
    tex
  end

  # Unicode for a sub- or superscript, or nil if it has a character without one.
  def self.script(text, table)
    chars = text.gsub(/\s+/, "").chars
    return nil if chars.empty? || chars.any? { |c| !table.key?(c) }

    chars.map { |c| table[c] }.join
  end

  # Plain text for TeX that has no macros left to expand.
  def self.unicode(tex)
    out = +""
    i = 0
    while i < tex.length
      c = tex[i]
      if c == "\\"
        name = tex[(i + 1)..][/\A([A-Za-z]+|.)/].to_s
        j = i + 1 + name.length
        if SYMBOLS.key?(name)
          out << SYMBOLS[name]
        elsif OPERATORS.include?(name)
          out << name << " "
        elsif DROPPED.include?(name)
          # Nothing: the delimiter or what follows comes next.
        elsif %w[begin end].include?(name)
          # Aligned equations are written on one line; other environments (matrices, cases) are marked, so that the
          # sentence is left out.
          env, j = group(tex, j)
          out << "\\#{name}#{env}" unless %w[aligned align gathered split].include?(env)
        elsif PLAIN.include?(name)
          arg, j = group(tex, j)
          out << unicode(arg)
        elsif name == "mathcal" || name == "mathscr"
          arg, j = group(tex, j)
          out << arg.chars.map { |ch| ch =~ /[A-Z]/ ? SCRIPT_EXCEPTIONS[ch] || (0x1D49C + ch.ord - 65).chr("UTF-8") : ch }.join
        elsif name == "mathfrak"
          arg, j = group(tex, j)
          out << arg.chars.map do |ch|
            if ch =~ /[A-Z]/ then FRAKTUR_EXCEPTIONS[ch] || (0x1D504 + ch.ord - 65).chr("UTF-8")
            elsif ch =~ /[a-z]/ then (0x1D51E + ch.ord - 97).chr("UTF-8")
            else ch
            end
          end.join
        elsif name == "mathbb"
          arg, j = group(tex, j)
          out << arg.chars.map { |ch| DOUBLE_STRUCK[ch] || ch }.join
        elsif ACCENTS.key?(name)
          arg, j = group(tex, j)
          inner = unicode(arg).strip
          out << (inner.length == 1 ? inner + ACCENTS[name] : inner)
        elsif %w[frac dfrac tfrac].include?(name)
          num, j = group(tex, j)
          den, j = group(tex, j)
          wrap = ->(x) { x.length > 1 && x =~ /[^\p{L}\p{N}′]/ ? "(#{x})" : x }
          out << wrap.(unicode(num).strip) << "/" << wrap.(unicode(den).strip)
        elsif name == "sqrt"
          arg, j = group(tex, j)
          inner = unicode(arg).strip
          out << "√" << (inner.length > 1 ? "(#{inner})" : inner)
        elsif name == "binom"
          top, j = group(tex, j)
          bottom, j = group(tex, j)
          out << "C(#{unicode(top).strip}, #{unicode(bottom).strip})"
        else
          # A command this doesn't know: marked, so that the sentence is left out.
          out << "\\#{name}"
        end
        i = j
      elsif c == "^" || c == "_"
        arg, j = group(tex, i + 1)
        inner = unicode(arg).strip
        table = c == "^" ? SUPERSCRIPTS : SUBSCRIPTS
        out.rstrip!
        inner = "°" if c == "^" && inner == "∘"
        out << (inner == "°" ? inner : script(inner, table) || (c == "^" ? "^(#{inner})" : "_(#{inner})"))
        i = j
      elsif c == "{" || c == "}" || c == "&"
        i += 1
      elsif c == "-"
        out << "−"
        i += 1
      elsif c == "~"
        out << " "
        i += 1
      else
        out << c
        i += 1
      end
    end
    out
  end

  def self.math_text(tex, macros)
    text = unicode(expand(tex, macros))
    text = text.gsub(/\s+/, " ").strip
    # Spaces around relations and binary operators, as in A ⊔ B = ({1} × A) ∪ ({2} × B).
    text.gsub(/\s*([=<>≤≥≠≈≡∈∉⊆⊂⊇⊃→↦⇒⇔∪∩⊔×∖∼]|\+|−(?=\s))\s*/) { " #{Regexp.last_match(1)} " }
        .gsub(/\A − /, "−").gsub(/([(\[{,]) − /, '\1−').gsub(/\s+/, " ").gsub(/([(\[{⟨]) /, '\1').gsub(/ ([)\]}⟩,])/, '\1').strip
  end

  # Plain text for a level's markdown, with its math in Unicode.
  def self.plain_text(markdown, macros)
    text = markdown.to_s.dup
    text.gsub!(/\{%.*?%\}|\{\{.*?\}\}/m, "")
    text.gsub!(/<!--.*?-->/m, "")
    # The math is set aside while the markdown is removed, so that its _ and * stay.
    math = []
    keep = ->(converted) { math << converted; "\u0000#{math.size - 1}\u0000" }
    text.gsub!(/\$\$(.+?)\$\$/m) { " #{keep.(math_text(Regexp.last_match(1), macros))} " }
    text.gsub!(/(?<![\\$])\$(?!\$)((?:\\.|[^$\\])+?)(?<!\\)\$/m) { keep.(math_text(Regexp.last_match(1), macros)) }
    text.gsub!(/!?\[([^\]]*)\]\([^)]*\)/, '\1')
    text.gsub!(/<[^>]+>/, "")
    text.gsub!(/(\*\*|__|\*|(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])|`)/, "")
    text.gsub!(/^\s*(#+|[-*+]|\d+\.)\s+/, "")
    text.gsub!(/\u0000(\d+)\u0000/) { math[Regexp.last_match(1).to_i] }
    text.gsub(/\s+/, " ").gsub(/ ([.,;:])/, '\1').strip
  end

  # The description: whole sentences up to MAX_LENGTH characters; a short start (often only the sentence that sets up
  # the context) goes on into the next sentence, cut at a word, with "…".
  def self.description(text)
    sentences = text.split(/(?<=[.!?])\s+(?=[\p{Lu}\p{N}$(])/).reject { |s| s.include?("\\") }
    return nil if sentences.empty?

    used = sentences.take_while.with_index { |_, n| sentences[0..n].join(" ").length <= MAX_LENGTH }
    out = used.join(" ")
    rest = sentences[used.size]
    return out if out.length >= 80 || rest.nil?

    cut = rest[0, MAX_LENGTH - 1 - (out.empty? ? 0 : out.length + 1)]
    cut = cut.sub(/\s+\S*\z/, "") if cut.include?(" ")
    [out, "#{cut.sub(/[\s,;:]+\z/, '')}…"].reject(&:empty?).join(" ")
  end

  # What the page offers, for its title.
  def self.title_suffix(doc)
    levels = (doc.data["levels"] || {}).values.select { |l| l.is_a?(Hash) }
    examples = %w[worked_examples positive_examples negative_examples].any? { |f| !(doc.data[f] || []).empty? }
    figures = levels.map { |l| l["figure"] }.compact
    interactive = figures.any? { |f| f.is_a?(Hash) && f["widget"] && f.dig("params", "drag") != false }
    parts = ["Definition"]
    parts << "Examples" if examples
    parts << (interactive ? "Interactive Figure" : "Figure") unless figures.empty?
    case parts.size
    when 1 then parts[0]
    when 2 then parts.join(" and ")
    else "#{parts[0..-2].join(', ')}, and #{parts[-1]}"
    end
  end

  class Generator < Jekyll::Generator
    safe true
    # After DictionaryIndex, which finds the examples of each definition.
    priority :low

    def generate(site)
      definitions = site.collections["definitions"]&.docs || []
      macros = DictionarySeo.notation_macros(site)
      descriptions = {}
      definitions.each do |doc|
        levels = doc.data["levels"]
        next unless levels.is_a?(Hash)

        level = DictionarySeo::LEVELS.map { |id| levels[id] }.find { |l| l.is_a?(Hash) && l["text"] }
        next unless level

        text = DictionarySeo.plain_text(level["text"], macros)
        description = DictionarySeo.description(text)
        descriptions[doc.data["slug"]] = description
        doc.data["seo_description"] ||= description if description
        doc.data["seo_title"] ||= "#{doc.data['title']}: #{DictionarySeo.title_suffix(doc)}" if doc.data["title"]
      end
      definitions.each do |doc|
        canonical = doc.data["synonym_of"]
        next unless canonical && descriptions[canonical]

        doc.data["seo_description"] ||= descriptions[canonical]
        doc.data["seo_title"] ||= "#{doc.data['title']}: Definition" if doc.data["title"]
      end
    end
  end
end
