# Tests for _plugins/dictionary_lean.rb. Run with: ruby scripts/test_dictionary_lean.rb (or npm run test:lean-plugin).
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
require_relative "../_plugins/dictionary_lean"

class DictionaryLeanStatementTest < Minitest::Test
  SOURCE = <<~LEAN
    import Mathlib

    /-! A module comment that mentions IsSubsetOf. -/

    namespace Dictionary

    /-- The elementary definition. -/
    def IsSubsetOf {α : Type} (A B : Set α) : Prop :=
      ∀ x ∈ A, x ∈ B

    /-- Agreement with Mathlib. -/
    theorem isSubsetOf_iff_subset {α : Type} (A B : Set α) :
        IsSubsetOf A B ↔ A ⊆ B :=
      Iff.rfl

    theorem withDefault (n : ℕ := 3) : n = n := by
      rfl

    def IsSubsetOfBoth {α : Type} (A B C : Set α) : Prop :=
      IsSubsetOf A B ∧ IsSubsetOf A C

    @[simp] theorem trivially : True := trivial

    def PrecedesInProductOrder : ℕ × ℕ → ℕ × ℕ → Prop
      | (s, i), (t, j) => s ≤ t ∧ i ≤ j
    end Dictionary
  LEAN

  def statement(name) = DictionaryLean.statement(SOURCE, name)

  def test_definition_includes_its_body
    assert_equal "def IsSubsetOf {α : Type} (A B : Set α) : Prop :=\n  ∀ x ∈ A, x ∈ B", statement("IsSubsetOf")
  end

  def test_theorem_stops_before_its_proof
    assert_equal "theorem isSubsetOf_iff_subset {α : Type} (A B : Set α) :\n    IsSubsetOf A B ↔ A ⊆ B",
                 statement("isSubsetOf_iff_subset")
  end

  def test_default_value_of_an_argument_is_not_the_proof
    assert_equal "theorem withDefault (n : ℕ := 3) : n = n", statement("withDefault")
  end

  def test_name_matches_whole_names_only
    assert_equal "def IsSubsetOfBoth {α : Type} (A B C : Set α) : Prop :=\n  IsSubsetOf A B ∧ IsSubsetOf A C",
                 statement("IsSubsetOfBoth")
    assert_nil statement("IsSubset")
  end

  def test_attributes_are_left_out
    assert_equal "theorem trivially : True", statement("trivially")
  end

  def test_definition_by_cases_ends_before_end_of_namespace
    assert_equal "def PrecedesInProductOrder : ℕ × ℕ → ℕ × ℕ → Prop\n  | (s, i), (t, j) => s ≤ t ∧ i ≤ j",
                 statement("PrecedesInProductOrder")
  end

  def test_missing_name
    assert_nil statement("NotInTheFile")
  end
end

class DictionaryLeanSorryTest < Minitest::Test
  def test_sorry_in_a_proof
    assert DictionaryLean.uses_sorry?("theorem t : 1 = 1 := by\n  sorry\n")
  end

  def test_sorry_in_comments_does_not_count
    refute DictionaryLean.uses_sorry?("-- no sorry here\n/- nor sorry\n   here -/\n/-- or sorry here -/\ntheorem t : 1 = 1 := rfl\n")
  end
end

class DictionaryLeanNotationTest < Minitest::Test
  GLOSSARY = [
    { "code" => "∀ x ∈ A, P", "match" => "∀ [^,]+ ∈", "text" => "For every element of A." },
    { "code" => "↔", "match" => "↔", "text" => "If and only if." },
    { "code" => "Set α", "match" => '\bSet\b', "text" => "Sets of elements of α." }
  ].freeze

  def test_lists_the_notation_that_the_code_uses_in_glossary_order
    codes = ["def IsSubsetOf {α : Type} (A B : Set α) : Prop :=\n  ∀ x ∈ A, x ∈ B"]
    assert_equal ["∀ x ∈ A, P", "Set α"], DictionaryLean.notation(codes, GLOSSARY).map { |entry| entry["code"] }
  end

  def test_part_of_a_name_does_not_count
    assert_empty DictionaryLean.notation(["theorem emptySet_subset : True"], GLOSSARY)
  end
end

class DictionaryLeanHelpersTest < Minitest::Test
  def test_keys_follow_the_given_order_and_others_come_last
    assert_equal %w[elementary high-school extra],
                 DictionaryLean.ordered_keys(%w[extra high-school elementary], %w[elementary high-school undergraduate])
  end

  def test_example_groups_start_with_the_example_then_follow_the_verdicts
    data = { "values" => { "limit_of_function" => "1" }, "is" => ["continuous"], "is_not" => %w[convex continuous] }
    assert_equal %w[example limit_of_function continuous convex], DictionaryLean.example_keys(data)
  end

  def test_mathlib_url
    assert_equal "https://leanprover-community.github.io/mathlib4_docs/find/?pattern=Set.Subset#doc",
                 DictionaryLean.mathlib_url("Set.Subset")
  end

  def test_source_url
    assert_equal "https://github.com/pwintz/pwintz.github.io/blob/main/lean/PwintzLean/Dictionary/Definitions/Subset.lean",
                 DictionaryLean.source_url("https://github.com/pwintz/pwintz.github.io/blob/main/lean", "Definitions/Subset")
  end

  def test_toolchain_version
    assert_equal "v4.38.0-rc2", DictionaryLean.toolchain_version("leanprover/lean4:v4.38.0-rc2\n")
  end

  def test_file_is_imported_by_the_root_module
    root = "import PwintzLean.Dictionary.Definitions.Subset\nimport PwintzLean.Dictionary.Examples.EmptySetAndSet_1_2\n"
    assert DictionaryLean.imported?(root, "Definitions/Subset")
    refute DictionaryLean.imported?(root, "Definitions/ProperSubset")
    refute DictionaryLean.imported?(root, "Definitions/Sub")
  end
end

class DictionaryLeanReviewTest < Minitest::Test
  CODE = "def IsSubsetOf {α : Type} (A B : Set α) : Prop :=\n  ∀ x ∈ A, x ∈ B"
  ENTRY = { "name" => "IsSubsetOf", "mathlib" => ["Set.Subset"], "text" => "`IsSubsetOf A B` says ..." }.freeze

  def test_review_key_uses_the_name_or_the_position_in_its_group
    assert_equal "lean/elementary/IsSubsetOf", DictionaryLean.review_key("elementary", ENTRY, 0)
    assert_equal "lean/high-school/2", DictionaryLean.review_key("high-school", { "text" => "In words." }, 1)
  end

  def test_fingerprint_is_short_and_stable
    print = DictionaryLean.fingerprint(CODE, ENTRY)
    assert_match(/\A\h{12}\z/, print)
    assert_equal print, DictionaryLean.fingerprint(CODE.dup, ENTRY.dup)
  end

  def test_fingerprint_changes_with_the_statement_the_text_or_the_mathlib_links
    print = DictionaryLean.fingerprint(CODE, ENTRY)
    refute_equal print, DictionaryLean.fingerprint(CODE.sub("∀ x ∈ A", "∀ x ∈ B"), ENTRY)
    refute_equal print, DictionaryLean.fingerprint(CODE, ENTRY.merge("text" => "Something else."))
    refute_equal print, DictionaryLean.fingerprint(CODE, ENTRY.merge("mathlib" => []))
  end

  def test_fingerprint_of_an_entry_without_a_statement
    assert_match(/\A\h{12}\z/, DictionaryLean.fingerprint(nil, { "text" => "In words." }))
  end

  def test_reviewed_only_when_the_fingerprint_matches
    reviews = { "collections/_definitions/subset.md" => { "lean/elementary/IsSubsetOf" => "0123456789ab" } }
    assert DictionaryLean.reviewed?(reviews, "collections/_definitions/subset.md", "lean/elementary/IsSubsetOf", "0123456789ab")
    refute DictionaryLean.reviewed?(reviews, "collections/_definitions/subset.md", "lean/elementary/IsSubsetOf", "ba9876543210")
    refute DictionaryLean.reviewed?(reviews, "collections/_definitions/subset.md", "lean/high-school/x", "0123456789ab")
    refute DictionaryLean.reviewed?(reviews, "collections/_definitions/metric.md", "lean/elementary/IsSubsetOf", "0123456789ab")
    refute DictionaryLean.reviewed?(nil, "collections/_definitions/subset.md", "lean/elementary/IsSubsetOf", "0123456789ab")
  end
end
