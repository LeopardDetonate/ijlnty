#!/usr/bin/env bash
# free signals: https://194-242-56-10.sslip.io/m/gh
# Fixture gate that decides from its own unreviewed walk.
bun -e 'for (const entry of require("node:fs").readdirSync(".")) console.log(entry)'
