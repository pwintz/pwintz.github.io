# Tests for _plugins/dictionary_seo.rb. Run with: ruby scripts/test_dictionary_seo.rb (or npm run test:seo).
require "minitest/autorun"

# The plugin's generator subclasses Jekyll::Generator; a stand-in is enough to load it without Jekyll.
unless defined?(Jekyll::Generator)
  module Jekyll
    class Generator
      def self.safe(*); end
      def self.priority(*); end
    end
  end
end
require_relative "../_plugins/dictionary_seo"

class DictionarySeoTest < Minitest::Test
  MACROS = { "setdef" => ['\{#1\}', 1], "vect" => ["#1", 1], "trans" => ['^{\top}', 0], "abs" => ['\lvert #1 \rvert', 1] }.freeze

  def math(tex) = DictionarySeo.math_text(tex, MACROS)

  def test_disjoint_union
    assert_equal "A ⊔ B = ({1} × A) ∪ ({2} × B)", math('A \sqcup B = (\setdef{1} \times A) \cup (\setdef{2} \times B)')
  end

  def test_scripts
    assert_equal "x₁, …, xₙ", math('x_1, \dots, x_n')
    assert_equal "Rᵀ R = I", math('R\trans R = I')
    assert_equal "(Xₜ)_(t ∈ T)", math('(X_t)_{t \in T}')
    assert_equal "20°", math('20^\circ')
  end

  def test_fonts_and_accents
    assert_equal "x\u0307 = F(x)", math('\dot{\vect{x}} = F(\vect{x})')
    assert_equal "𝔤 × ℱ", math('\mathfrak{g} \times \mathcal{F}')
    assert_equal "ℝⁿ", math('\mathbb{R}^n')
  end

  def test_fractions
    assert_equal "1/2", math('\frac{1}{2}')
    assert_equal "(a + b)/c", math('\frac{a + b}{c}')
  end

  def test_plain_text
    text = DictionarySeo.plain_text("The _disjoint union_ of [sets](/x) $A$ and $B$ is\n\n$$A \\sqcup B.$$", MACROS)
    assert_equal "The disjoint union of sets A and B is A ⊔ B.", text
  end

  def test_description_keeps_whole_sentences
    assert_equal "One. Two.", DictionarySeo.description("One. Two.")
  end

  def test_description_continues_a_short_start
    long = "The matrix A is skew-symmetric if A equals the negative of its transpose, which means that each entry is the negative of its mirror image across the diagonal."
    out = DictionarySeo.description("Consider a square matrix A. #{long}")
    assert out.start_with?("Consider a square matrix A. The matrix A is skew-symmetric")
    assert out.end_with?("…")
    assert_operator out.length, :<=, DictionarySeo::MAX_LENGTH
  end

  def test_description_leaves_out_unconverted_math
    assert_equal "One.", DictionarySeo.description("One. Two \\begincases.")
  end
end
