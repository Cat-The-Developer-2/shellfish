import client from "./client.js";
import { TOOLS } from "./constants.js";
import figlet from "figlet";
import chalk from "chalk";
import { text } from "@clack/prompts";

async function main() {
  const model = "gpt-4o-mini";

  const tools = TOOLS;

  //   TODO: complete this message array with the user message and any other necessary messages
  const messages = [
    {
      role: "system",
      content:
        "You are a senior software engineer. You are given a task to perform. You have access to the following tools: read, write, bash, edit. Use these tools to complete the task. If you need to read or write files, use the read and write tools. If you need to execute shell commands, use the bash tool. If you need to edit files, use the edit tool.",
    },
  ];

  let exit = false;

  // Starting UI
  const banner = await figlet.textSync("Shellfish");
  const coloredBanner = chalk.cyan(banner);
  const description =
    "Welcome to Shellfish! A terminal AI agent powered by the OpenAI API. It can read, write, and edit files and run shell commands.";

  console.clear();
  console.log(coloredBanner);
  console.log(description);

  while (!exit) {
    const prompt = await text({
      message: "Write your prompt here (or type 'exit' to quit):",
      placeholder: "Write your prompt here...",
      validate: (value) => {
        if (value.trim().length === 0) {
          return "Prompt cannot be empty.";
        }
      },
    });
    if (prompt.toLowerCase() === "exit") {
      exit = true;
    } else {
      messages.push({ role: "user", content: prompt.trim() });
    }
  }

  console.log(chalk.yellow("Processing your request..."));
  console.log(messages);
}

main();
