import banner from "./ui/banner.js";
import { messages } from "./config.js";
import agent from "./agent/agent.js";
import { exit } from "./ui/prompt.js";

async function main() {
  await banner();

  while (!exit) {
    await agent();
  }

  console.log(messages);
}

main();
