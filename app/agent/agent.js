import client from "../client.js";
import { model, messages } from "../config.js";
import tools from "../tools/index.js";
import readFile from "../tools/readFile.js";
import runBash from "../tools/runBash.js";
import writeFile from "../tools/writeFile.js";

import {
  startSpinner,
  showThinking,
  showAnswer,
  showError,
} from "../ui/output.js";
import { prompt, exit } from "../ui/prompt.js";

async function assistant() {
  const last = messages[messages.length - 1];
  if (last?.role !== "tool") {
    await prompt();
    if (exit) return null;
  }

  const spinner = startSpinner();

  let message;
  try {
    const response = await client.chat.completions.create({
      model,
      messages,
      tools,
    });
    message = response.choices[0].message;
    let tool_calls = message.tool_calls;

    let toolResults = [];

    // Handle no tool calls
    if (!tool_calls || tool_calls.length === 0) {
      spinner.stop();
      messages.push(message);
    } else {
      //  Handle multiple tool calls
      for (const tool_call of tool_calls) {
        const tool_name = tool_call.function.name;

        let result = "";

        const args = JSON.parse(tool_call.function.arguments);

        if (tool_name === "read") {
          const filePath = args.file_path;

          // Read the contents of the file
          result = await readFile(filePath);
        } else if (tool_name === "write") {
          const filePath = args.file_path;
          const content = args.content;

          // Write the content to the file
          result = await writeFile(filePath, content);
        } else if (tool_name === "bash") {
          const command = args.command;

          // Execute the shell command
          result = await runBash(command);
        } else {
          result = `Unknown tool: ${tool_name}`;
        }

        toolResults.push({
          role: "tool",
          tool_call_id: tool_call.id,
          content: result,
        });
      }

      spinner.stop();
      messages.push(message, ...toolResults);
    }
  } catch (err) {
    spinner.stop();
    showError(err.message);
    return null;
  }

  if (message.reasoning) showThinking(message.reasoning);
  if (message.content) showAnswer(message.content);

  return message;
}

export default assistant;
