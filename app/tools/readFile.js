import fs from "fs";

function readFile(filePath) {
  // Check if the file exists
  const stat = fs.statSync(filePath);

  //   if it is a directory, return the list of files in the directory
  if (stat.isDirectory()) {
    const entries = fs.readdirSync(filePath);
    return `Directory listing for ${filePath}:\n${entries.join("\n")}`;
  }

  //   else return the contents of the file
  return fs.readFileSync(filePath, "utf8");
}

export default readFile;
