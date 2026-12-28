# Keeps `jekyll serve` from using more and more memory with every rebuild.
#
# Jekyll's filters (where, group_by, sort, and so on) keep the properties of each document that they read in
# site.filter_cache, with the document itself as the key. Site#reset, which starts every rebuild, makes new documents
# but doesn't empty this cache (as of Jekyll 4.4.1), so the documents of every earlier build stay in memory.
Jekyll::Hooks.register :site, :after_reset do |site|
  site.filter_cache.clear
end
