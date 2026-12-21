# frozen_string_literal: true

# Loaded through RUBYOPT by scripts/serve-local.sh: write output at once, even into a pipe,
# so the serve logs (and the watchdog that reads them) stay current.
$stdout.sync = true
$stderr.sync = true
