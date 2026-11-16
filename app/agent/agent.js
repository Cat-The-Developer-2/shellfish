import client from "../client.js";
import { model, messages } from "../config.js";
import tools from "../tools/index.js";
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
  } catch (err) {
    spinner.stop();
    showError(err.message);
    return null;
  }

  spinner.stop();
  messages.push(message);

  if (message.reasoning) showThinking(message.reasoning);
  if (message.content) showAnswer(message.content);

  return message;
}

export default assistant;
