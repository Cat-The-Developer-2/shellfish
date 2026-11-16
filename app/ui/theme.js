import chalk from "chalk";
import { stripVTControlCharacters as strip } from "node:util";

chalk.level = 3; // backup in case FORCE_COLOR isn't set

export const WIDTH = (process.stdout.columns || 80) - 2;

export const C = {
  panel: "#2a2e35", // panel background (header, your messages, input)
  accent: "#9d4edd", // left bar on your messages
  text: "#e6e6e6",
  dim: "#6b7280", // tool lines, thinking, model name
};

// A panel: left bar + solid background, padded to full width
export function panel(lines, bar = C.accent) {
  const row = (line = "") => {
    const body = "  " + line;
    const fill = " ".repeat(Math.max(0, WIDTH - 1 - strip(body).length));
    return (
      chalk.hex(bar).bgHex(C.panel)("▎") + chalk.bgHex(C.panel)(body + fill)
    );
  };
  return [row(), ...lines.map(row), row()].join("\n");
}
