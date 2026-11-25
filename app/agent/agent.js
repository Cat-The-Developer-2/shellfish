import client from "../client.js";
import { model, messages } from "../config.js";
import editFile from "../tools/editFile.js";
import tools from "../tools/index.js";
import readFile from "../tools/readFile.js";
import runBash from "../tools/runBash.js";
import writeFile from "../tools/writeFile.js";

import {
  startSpinner,
  showThinking,
  showAnswer,
  showError,
  showToolCall,
  showToolResult,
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
  } catch (err) {
    spinner.stop();
    showError(err.message);
    return null;
  }

  spinner.stop();
  messages.push(message);

  // show thinking and text first, so they appear above the tool lines
  if (message.reasoning) showThinking(message.reasoning);
  if (message.content) showAnswer(message.content);

  const tool_calls = message.tool_calls;
  if (!tool_calls || tool_calls.length === 0) return message;

  for (const tool_call of tool_calls) {
    const tool_name = tool_call.function.name;
    let result = "";

    try {
      const args = JSON.parse(tool_call.function.arguments);

      showToolCall(tool_name, args); // before running

      if (tool_name === "read") {
        result = await readFile(args.file_path);
      } else if (tool_name === "write") {
        result = await writeFile(args.file_path, args.content);
      } else if (tool_name === "bash") {
        result = await runBash(args.command);
      } else if (tool_name === "edit") {
        await editFile(args.file_path, args.edits);
      } else {
        result = `Error: unknown tool ${tool_name}`;
      }
    } catch (err) {
      result = `Error: ${err.message}`; // goes back to the model so it can retry
    }

    showToolResult(tool_name, result); // after running

    messages.push({
      role: "tool",
      tool_call_id: tool_call.id,
      content: String(result),
    });
  }

  return message;
}

export default assistant;
