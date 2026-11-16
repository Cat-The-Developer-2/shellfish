import chalk from "chalk";
import ora from "ora";
import wrapAnsi from "wrap-ansi";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";
import { stripVTControlCharacters as strip } from "node:util";
import { model } from "../config.js";
import { C, WIDTH, panel } from "./theme.js";

marked.use(markedTerminal({ width: WIDTH - 4, reflowText: true }));

const dim = chalk.hex(C.dim);
const indent = (text) =>
  text
    .split("\n")
    .map((l) => "  " + l)
    .join("\n");

export function showHeader() {
  const left = chalk.bold.hex(C.text)("# Shellfish");
  const right = dim(model);
  const gap = Math.max(1, WIDTH - 5 - strip(left).length - strip(right).length);
  console.clear();
  console.log(panel([left + " ".repeat(gap) + right], C.dim));
}

export function startSpinner() {
  return ora({ text: dim("Thinking..."), color: "blue", indent: 2 }).start();
}

export function showThinking(text) {
  const label = "⣿ Thinking: ";
  const pad = " ".repeat(label.length);
  const lines = wrapAnsi(text.trim(), WIDTH - 2 - label.length, { hard: true })
    .split("\n")
    .map((l, i) => "  " + (i === 0 ? label : pad) + l);
  console.log("\n" + dim.italic(lines.join("\n")));
}

export function showAnswer(markdown) {
  console.log("\n" + indent(marked.parse(markdown).trim()) + "\n");
}

export function showError(msg) {
  console.log("\n" + chalk.red(`  ✗ ${msg}`) + "\n");
}
