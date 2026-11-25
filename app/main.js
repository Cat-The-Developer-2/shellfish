import { messages } from "./config.js";
import agent from "./agent/agent.js";
import { exit } from "./ui/prompt.js";
import { showHeader } from "./ui/output.js";

async function main() {
  showHeader();

  while (!exit) {
    await agent();
  }

  console.log(messages);
}

main();
