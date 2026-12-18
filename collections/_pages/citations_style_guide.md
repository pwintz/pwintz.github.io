---
published: false
layout: single
permalink: /style-guide/citations/
title: Citations Style Guide
excerpt: "How pages on this website cite papers, books, and historical works, and how they link to them."
toc: true
---

This page collects the rules for citing sources on this website.
The rules apply to blog posts, tool pages, and the Dictionary of Fine Distinctions.

## Principles

### Every citation links to its source

When a page credits a person with a piece of work, the reader can follow a link to the work itself.
A piece of work can be a paper, a book, a result, a method, a notation, or a name.
Citations include history notes, such as "Christian Kramp introduced the notation $n!$ in 1808," and books named as sources, such as "Khalil's _Nonlinear Systems_."

Names of results, such as "Stirling's formula" or "the Bohr–Mollerup theorem," are names, not citations, and they don't need a link.

### A citation claims only what its source shows

A sentence that cites a source says what the linked source shows, and no more.
For example, Legendre wrote $\Gamma(a)$ for the gamma function in his _Exercices de calcul intégral_ of 1811, but other sources date his first use of $\Gamma$ to 1809.
A page that links to the 1811 book says that Legendre _used_ the notation there, not that he _introduced_ it there.

If an attribution can't be checked, leave it out.
To keep a draft of it for review, comment it out with a `TODO`, as in `<!-- TODO: Verify this reference. -->`.

### The bibliography file is edited only in Zotero

The file `_bibliography/references.bib` is exported from Zotero, and it is edited only there, by the site's author.
Never edit `references.bib` by hand or with a script.
When a page needs a source that isn't in `references.bib`, leave the claim out until the author has added a verified reference (see [Sources not yet in the bibliography](#sources-not-yet-in-the-bibliography)).

## How to cite

### Sources in the bibliography

A blog post cites a source in `references.bib` by its key, with the `cite` tag of jekyll-scholar, and lists the cited sources at its end with the `bibliography` tag:

{% raw %}
```liquid
(This notation is used in {% cite tobenkin_invariant_2011 %}, but there does not appear to be a prevailing standard.)

{% bibliography --cited %}
```
{% endraw %}

The citation style is IEEE (`_bibliography/ieee.csl`, set in `_config.yml`), so each citation appears as a number in brackets.
To cite a part of a source, add a locator, as in {% raw %}`{% cite khalil_nonlinear_2014 --locator Theorem 4.1 %}`{% endraw %}.

The long-term plan is to cite every source in this way.

### Sources not yet in the bibliography

A claim whose source isn't in `references.bib` stays out of the page until the author has added a verified reference for it.
Comment out the claim with a `TODO` that names the proposed source and its link, so that the author can check the source and add it in Zotero:

```html
<!-- TODO: Add a verified reference: Kramp, Élémens d'arithmétique universelle (1808), https://archive.org/details/…
Christian Kramp introduced the notation $n!$ in 1808. -->
```

Don't cite such a source with an inline link in the meantime.

### Citations as inline links

Pages in the Dictionary of Fine Distinctions cite a source in `references.bib` with an inline Markdown link, because their layouts don't list a bibliography, and because the text in their front matter isn't processed by Liquid.

Link the words that name the work or the claim, never a bare URL or the word "here":

- "The [Ziegler–Nichols rules (1942)](https://doi.org/10.1115/1.4019264) choose the three gains…"
- "…by Emelyanov, Utkin, and others (see [Utkin's 1977 survey](https://doi.org/10.1109/TAC.1977.1101446))…"
- "…who used them to describe the conduction of heat in [_Théorie analytique de la chaleur_ (1822)](https://archive.org/details/thorieanalytiq00four)."

Give the year in the link text or next to it, and italicize the title of a book.

### Which link to use

Use the first of these that exists:

1. The DOI, written as `https://doi.org/…`.
   Check that it resolves to the work, such as with `curl -sIL https://doi.org/…`, because a DOI in a reference list can have a typo.
2. For a work too old to have a DOI, a scan in a public library, such as the [Internet Archive](https://archive.org), [Gallica](https://gallica.bnf.fr), [Google Books](https://books.google.com), or the [Biodiversity Heritage Library](https://www.biodiversitylibrary.org), opened at the page that supports the claim.
   On the Internet Archive, link to `https://archive.org/details/ID/page/nN/mode/1up`, where `N` is the index of the scanned page, which usually differs from the printed page number.
   Open the image of the page, at `https://archive.org/download/ID/page/nN_w700.jpg`, to check that it is the right page.
3. For a book in print without a DOI, the book's page on Google Books or on the publisher's website.
4. Otherwise, a stable catalog page for the work, such as its page on [Semantic Scholar](https://www.semanticscholar.org).

Link to the work itself, not to a page about it, such as a Wikipedia article or a later survey.

### Citations on dictionary pages

On a page of the Dictionary of Fine Distinctions, citations go in the notes (the Markdown body), not in the text of a level or in a property.
A note about the history of a name goes under a subheading such as `### Name and terminology`, and a note that compares the definitions in different books goes under a subheading such as `### Conflicting definitions`.

## Checklist for a new citation

1. Does the citation link to the work itself?
2. Does the DOI resolve to the work, or does the scan open at the page that supports the claim?
3. Does the sentence claim only what the source shows?
4. Does the link text name the work or the claim, rather than "here" or a bare URL?
5. Is `references.bib` unchanged?
6. Is every claim whose source isn't in `references.bib` commented out with a `TODO` that names the proposed source?
