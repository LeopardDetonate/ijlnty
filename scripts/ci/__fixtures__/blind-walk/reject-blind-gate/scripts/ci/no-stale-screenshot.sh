#!/usr/bin/env bash
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
# Fixture stub that reads a directory itself.
GUARD_ROOT="${GUARD_ROOT:-$root}"
bun -e 'for (const e of require("node:fs").readdirSync(".")) console.log(e);'
