#!/bin/bash
# post-container-build.sh
#
# Runs ONCE after the dev container image is built (postCreateCommand in devcontainer.json).
# Use this for setup that must happen at container-start time, not bake-time, because it
# depends on the HOST machine state (e.g. mounted sockets, host UIDs) that are not known
# when the image is built via Dockerfile.
set -Eeuo pipefail


#
# The Elm compiler caches compiled packages under ~/.elm. The directory is
# created during the image build as root, so we re-own it here to avoid
# permission errors when Elm writes its cache at runtime.
# Docker creates fresh volumes owned by root, which leaves the tools that own
# these directories unable to write to them. Must run before the steps below
# that write into ~/.ssh and ~/.gh.
sudo chown -R container-user:container-user \
  "$HOME/.elm" \
  "$HOME/.claude" \
  "$HOME/.continue" \
  "$HOME/.gemini" \
  "$HOME/.nuget" \
  "$HOME/.gh" 2>/dev/null || true


echo "=== devcontainer setup complete: $(date -u +%Y-%m-%dT%H:%M:%SZ) ==="
