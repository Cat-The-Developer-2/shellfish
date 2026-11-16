import { TextPrompt, isCancel } from "@clack/core";
import chalk from "chalk";
import wrapAnsi from "wrap-ansi";
import { messages, model } from "../config.js";
import { C, WIDTH, panel } from "./theme.js";

const INNER = WIDTH - 5; // room for bar + padding
const wrap = (text) =>
  wrapAnsi(text, INNER, { hard: true, trim: false }).split("\n");

let exit = false;

async function prompt() {
  const input = await new TextPrompt({
    validate: (v) => (!v?.trim() ? "Prompt cannot be empty." : undefined),
    render() {
      // after submitting, the input panel stays on screen and becomes your message
      if (this.state === "submit") {
        return "\n" + panel(wrap(chalk.hex(C.text)(this.value ?? "")));
      }
      if (this.state === "cancel") return "";

      const raw = this.userInput ?? this.value ?? ""; // name differs by version
      const withCursor = this.userInputWithCursor ?? this.valueWithCursor;

      const body = raw
        ? wrap(chalk.hex(C.text)(withCursor))
        : [chalk.inverse(" ") + chalk.hex(C.dim)("Ask anything...")];

      const lines = [...body, "", chalk.hex(C.dim)(model)];
      let out = "\n" + panel(lines);
      if (this.state === "error") out += "\n" + chalk.red(`  ${this.error}`);
      return out;
    },
  }).prompt();

  if (isCancel(input) || input.trim().toLowerCase() === "exit") {
    exit = true;
    return;
  }

  messages.push({ role: "user", content: input.trim() });
}

export { prompt, exit };
