// read, write, bash, edit
const tools = [
  {
    type: "function",
    function: {
      name: "read",
      description:
        "Read and return the contents of a file. file_path must point to a file, not a directory.",
      parameters: {
        type: "object",
        properties: {
          file_path: {
            type: "string",
            description: "path to a file to read",
          },
        },
        required: ["file_path"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "write",
      description: "Write content to a file",
      parameters: {
        type: "object",
        required: ["file_path", "content"],
        properties: {
          file_path: {
            type: "string",
            description: "The path of the file to write to",
          },
          content: {
            type: "string",
            description: "The content to write to the file",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "bash",
      description: "Execute a shell command",
      parameters: {
        type: "object",
        required: ["command"],
        properties: {
          command: {
            type: "string",
            description: "The command to execute",
          },
        },
      },
    },
  },
  // {
  //   type: "function",
  //   function: {
  //     name: "edit",
  //     description:
  //       "Make precise edits to a file using exact text replacement. Each oldText must match exactly once in the file. Multiple disjoint edits can be applied in one call.",
  //     parameters: {
  //       type: "object",
  //       required: ["file_path", "edits"],
  //       properties: {
  //         file_path: {
  //           type: "string",
  //           description: "The path of the file to edit",
  //         },
  //         edits: {
  //           type: "array",
  //           description:
  //             "List of edits to apply. Each edit targets a separate, non-overlapping part of the file.",
  //           items: {
  //             type: "object",
  //             required: ["oldText", "newText"],
  //             properties: {
  //               oldText: {
  //                 type: "string",
  //                 description:
  //                   "The exact text to find in the file, including whitespace and indentation. Must be unique in the file.",
  //               },
  //               newText: {
  //                 type: "string",
  //                 description: "The text to replace oldText with",
  //               },
  //             },
  //           },
  //         },
  //       },
  //     },
  //   },
  // },
];

export default tools;
