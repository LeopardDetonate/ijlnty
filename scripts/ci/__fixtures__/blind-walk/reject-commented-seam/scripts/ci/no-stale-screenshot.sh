#!/usr/bin/env bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
# Fixture stub that uses the helper and still reads a directory itself.
GUARD_ROOT="${GUARD_ROOT:-$root}"
CI_WALK_LIB=x bun -e 'const { collectOrExit } = await import(process.env.CI_WALK_LIB); require("node:fs").readdirSync(".");'
