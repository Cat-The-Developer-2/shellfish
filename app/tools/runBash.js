import { execSync } from "child_process";

function runBash(command) {
  try {
    return execSync(command, {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"],
      timeout: 10000,
    });
  } catch (e) {
    return e.stderr || e.message;
  }
}

export default runBash;
