#!/usr/bin/env bash
# Serve the site locally, including unpublished pages, using the local clone of the UnicodeIt fork (../unicodeit).
# Usage: npm run serve
# Extra arguments are passed to `jekyll serve`, e.g., `npm run serve -- --livereload`.
#
# Output of each run is also saved in log/serve/<date-time>/ (log/serve/latest links to the newest):
#   jekyll.log    Jekyll's output, including errors from its file listener
#   esbuild.log   output of the TypeScript watcher
#   watchdog.log  what scripts/serve_watchdog.rb noticed and did
# The TypeScript watcher is restarted if it exits.
# The watchdog restarts Jekyll if Jekyll stops rebuilding after file changes.
set -euo pipefail
cd "$(dirname "$0")/.."

# Link node_modules/unicodeit to ../unicodeit, unless it is already linked.
# (A plain `npm install` replaces the link with the version pinned in package.json.)
if [ "$(readlink -f node_modules/unicodeit 2>/dev/null)" != "$(readlink -f ../unicodeit)" ]; then
  echo "Linking node_modules/unicodeit to ../unicodeit"
  npm run --silent link:unicodeit
fi

# The Jekyll watcher ignores an excluded folder only if it exists at startup,
# so create the folders that `npm test`, Claude, and this script write to before starting it.
mkdir -p .test-build .superpowers log/serve
session="log/serve/$(date +%Y-%m-%d_%H%M%S)"
mkdir -p "$session"
ln -sfn "$(basename "$session")" log/serve/latest
echo "Logging to $session/"

# Kill a process and all of its descendants.
kill_tree() {
  local child
  for child in $(pgrep -P "$1" 2>/dev/null); do kill_tree "$child"; done
  kill "$1" 2>/dev/null || true
}

jekyll_pid=""
cleanup() {
  trap - EXIT INT TERM
  for pid in ${esbuild_loop:-} ${watchdog:-} $jekyll_pid; do kill_tree "$pid"; done
  wait 2>/dev/null || true
}
trap cleanup EXIT
trap 'exit 130' INT TERM

# Rebuild the TypeScript bundles whenever a source file changes, including files in ../unicodeit.
# (`npm run watch` uses `esbuild --watch=forever`: plain `--watch` exits when stdin closes,
# which happens at once in a background job.)
(
  while true; do
    npm run --silent watch </dev/null || true
    echo "[serve-local $(date +%H:%M:%S)] The TypeScript watcher exited; restarting it in 2 seconds."
    sleep 2
  done
) > >(tee -a "$session/esbuild.log") 2>&1 &
esbuild_loop=$!

# Ruby buffers output that does not go to a terminal; sync it so the logs stay current.
export RUBYOPT="${RUBYOPT:+$RUBYOPT }-r$PWD/scripts/ruby_sync_output.rb"

bundle exec ruby scripts/serve_watchdog.rb "$session" . > >(tee -a "$session/watchdog.log") 2>&1 &
watchdog=$!

while true; do
  rm -f "$session/restart-requested"
  echo "=== serve-local: starting Jekyll at $(date +%s) ===" >> "$session/jekyll.log"
  bundle exec jekyll serve --incremental --unpublished "$@" </dev/null > >(tee -a "$session/jekyll.log") 2>&1 &
  jekyll_pid=$!
  echo "$jekyll_pid" > "$session/jekyll.pid"
  status=0
  wait "$jekyll_pid" || status=$?
  if [ -f "$session/restart-requested" ]; then
    echo "[serve-local $(date +%H:%M:%S)] Restarting Jekyll (requested by the watchdog; see $session/watchdog.log)."
    continue
  fi
  echo "[serve-local $(date +%H:%M:%S)] Jekyll exited with status $status. Its output is in $session/jekyll.log."
  exit "$status"
done
