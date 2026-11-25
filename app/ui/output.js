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

const green = chalk.hex("#7fd962");
const red = chalk.hex("#e06c75");
const neonBlue = chalk.hex("#56cfe1");

const neonGreen = chalk.hex("#80ffdb");

const neonOrange = chalk.hex("#fb5607");

const ICONS = { read: "→", write: "←", edit: "✱", bash: "$" };
const MAX_LINES = 8;

const cap = (s) => s[0].toUpperCase() + s.slice(1);

// trim a single line to fit the terminal
const clip = (s) => {
  s = s.replace(/\t/g, "  ");
  return s.length > WIDTH - 10 ? s.slice(0, WIDTH - 11) + "…" : s;
};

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

// first MAX_LINES lines, each prefixed (+ / -), then a "more lines" note
function preview(text, prefix, color) {
  const lines = String(text).split("\n");
  const shown = lines
    .slice(0, MAX_LINES)
    .map((l) => "    " + color(`${prefix} ${clip(l)}`));
  if (lines.length > MAX_LINES) {
    shown.push(dim(`    … ${lines.length - MAX_LINES} more lines`));
  }
  return shown.join("\n");
}

// runs BEFORE the tool executes: what is about to happen
export function showToolCall(name, args) {
  const icon = ICONS[name] ?? "✱";

  if (name === "bash") {
    const cmd = clip(String(args.command ?? "").split("\n")[0]);
    console.log("\n" + neonGreen(`  ${icon} ${cmd}`));
    return;
  }

  console.log(
    "\n" + neonOrange(`  ${icon} ${cap(name)} ${args.file_path ?? ""}`),
  );

  if (name === "write") {
    console.log(neonBlue(preview(args.content ?? "", "+", green))); // what's going into the file
  }

  if (name === "edit") {
    for (const e of args.edits ?? []) {
      console.log(preview(e.oldText, "-", red));
      console.log(preview(e.newText, "+", green));
    }
  }
}

// runs AFTER the tool executes: what came back
export function showToolResult(name, result) {
  const text = String(result ?? "");

  if (text.startsWith("Error")) {
    console.log(red(`    ✗ ${clip(text)}`));
    return;
  }

  if (name === "bash") {
    console.log(
      text.trim() ? preview(text.trimEnd(), " ", dim) : dim("    (no output)"),
    );
    return;
  }

  if (name === "read") {
    console.log(dim(`    ${text.split("\n").length} lines read`));
    return;
  }

  console.log(dim(`    ${clip(text)}`)); // write / edit confirmation
}
