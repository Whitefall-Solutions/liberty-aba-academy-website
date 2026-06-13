#!/usr/bin/env bash
#
# monthly-release-notes.sh — emit a Markdown summary of all releases created in a
# given month, ready to paste into a client invoice.
#
# Releases are tagged yyyy.MM.dd.x by the "Azure Static Web Apps CI/CD" workflow,
# so a billing month is simply a tag prefix (e.g. "2026.06."). This pulls every
# release whose tag starts with that prefix and prints its auto-generated notes.
#
# Usage:
#   scripts/monthly-release-notes.sh [YYYY.MM] [owner/repo]
#
#   YYYY.MM     Billing month. Defaults to the current month (UTC).
#   owner/repo  Target repository. Defaults to this repo's "origin" remote.
#
# Examples:
#   scripts/monthly-release-notes.sh                 # current month, this repo
#   scripts/monthly-release-notes.sh 2026.06         # June 2026, this repo
#   scripts/monthly-release-notes.sh 2026.06 acme/site
#
# Requires: gh (authenticated), jq.

set -euo pipefail

err() { printf 'error: %s\n' "$1" >&2; exit 1; }

command -v gh >/dev/null 2>&1 || err "the GitHub CLI 'gh' is required (https://cli.github.com)"
command -v jq >/dev/null 2>&1 || err "'jq' is required"

# --- Resolve the billing month ----------------------------------------------
month="${1:-$(date -u +%Y.%m)}"
[[ "$month" =~ ^[0-9]{4}\.(0[1-9]|1[0-2])$ ]] \
  || err "month must be in YYYY.MM format (e.g. 2026.06); got '${month}'"
prefix="${month}."   # trailing dot anchors to yyyy.MM. and avoids matching 2026.060

# --- Resolve the target repository ------------------------------------------
repo="${2:-}"
if [[ -z "$repo" ]]; then
  # Prefer gh's own repo detection; fall back to parsing the origin remote URL.
  repo="$(gh repo view --json nameWithOwner --jq .nameWithOwner 2>/dev/null || true)"
  if [[ -z "$repo" ]]; then
    origin="$(git remote get-url origin 2>/dev/null || true)"
    [[ -n "$origin" ]] || err "could not determine repository; pass it as the second argument (owner/repo)"
    # Handle both git@github.com:owner/repo.git and https://github.com/owner/repo.git
    repo="$(printf '%s' "$origin" | sed -E 's#^.*[:/]([^/]+/[^/]+)$#\1#; s#\.git$##')"
  fi
fi

# --- Fetch and format --------------------------------------------------------
# Sort ascending by tag so the invoice reads chronologically. Each release is
# reduced to a single "<tag> - <summary>" line, where <summary> is the first
# bullet of its release notes, stripped of Markdown and any auto-generated
# "by @user in <url>" / "Release:" boilerplate so it reads as plain English.
output="$(
  gh api --paginate "repos/${repo}/releases?per_page=100" \
    | jq -rs --arg prefix "$prefix" '
        (add // [])
        | map(select(.tag_name | startswith($prefix)))
        | sort_by(.tag_name)
        | .[]
        | .tag_name as $t
        | ((.body // "")
           | split("\n")
           | map(select(test("^\\s*[-*]\\s+")))
           | (.[0] // "(no description provided)")
           | sub("^\\s*[-*]\\s+"; "")
           | sub("^Release:\\s*"; "")
           | sub("\\s+by @[^ ]+ in https?://[^ ]+$"; "")
           | gsub("`"; "")
           | sub("\\s+$"; "")) as $s
        | "\($t) - \($s)"
      '
)"

if [[ -z "$output" ]]; then
  printf 'No releases found for %s in %s.\n' "$month" "$repo" >&2
  exit 0
fi

# --- Emit the invoice block --------------------------------------------------
printf 'Release Notes:\n'
printf '%s\n' "$output"
