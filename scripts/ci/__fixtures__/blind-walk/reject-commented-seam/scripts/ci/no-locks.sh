#!/usr/bin/env bash
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
# Fixture stub that takes its walk from the shared helper.
# GUARD_ROOT="${GUARD_ROOT:-$root}"
CI_WALK_LIB=x bun -e 'const { collectOrExit } = await import(process.env.CI_WALK_LIB);'
