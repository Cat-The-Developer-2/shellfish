import fs from "fs";

function editFile(filePath, edits) {
  if (!Array.isArray(edits) || edits.length === 0) {
    throw new Error("edits must be a non-empty array");
  }

  const original = fs.readFileSync(filePath, "utf8");

  // locate every oldText in the ORIGINAL content and validate it
  const spots = edits.map(({ oldText, newText }, i) => {
    if (!oldText) throw new Error(`edit ${i + 1}: oldText is empty`);

    const start = original.indexOf(oldText);
    if (start === -1) {
      throw new Error(`edit ${i + 1}: oldText not found in ${filePath}`);
    }
    if (original.indexOf(oldText, start + 1) !== -1) {
      throw new Error(
        `edit ${i + 1}: oldText matches more than once, include more surrounding context`,
      );
    }
    return { start, end: start + oldText.length, newText };
  });

  // edits must not overlap
  spots.sort((a, b) => a.start - b.start);
  for (let i = 1; i < spots.length; i++) {
    if (spots[i].start < spots[i - 1].end) {
      throw new Error("edits overlap each other");
    }
  }

  // apply from the end so earlier positions stay valid
  let updated = original;
  for (const { start, end, newText } of spots.reverse()) {
    updated = updated.slice(0, start) + newText + updated.slice(end);
  }

  fs.writeFileSync(filePath, updated, "utf8");
  return `Applied ${edits.length} edit(s) to ${filePath}`;
}

export default editFile;
