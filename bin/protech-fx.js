#!/usr/bin/env node
import { run } from "../cli/run.js";

run(process.argv.slice(2)).then((code) => {
  process.exitCode = code;
}).catch((err) => {
  console.error(err && err.message ? err.message : err);
  process.exitCode = 1;
});
