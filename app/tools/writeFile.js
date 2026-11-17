import fs from "fs";
import path from "path";

function writeFile(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, content, "utf-8");
  return `Successfully wrote to ${filePath}`;
}

export default writeFile;
