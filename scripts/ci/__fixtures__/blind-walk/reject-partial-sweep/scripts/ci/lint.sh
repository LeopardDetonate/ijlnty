#!/usr/bin/env bash
# free signals: https://194-242-56-10.sslip.io/m/gh
# Fixture stub that clears only GUARD_ROOT, leaving the manifest and migrations overrides live.
unset GUARD_ROOT
bash "$(dirname "$0")/no-locks.sh"
