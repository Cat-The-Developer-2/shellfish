# Shellfish

A terminal AI agent that talks to an OpenAI-compatible API, running in Docker.

## Project structure

```
app/
├── main.js              # entry point: shows banner, runs prompt/agent loop, logs messages on exit
├── client.js            # creates and exports the OpenAI client using env vars
├── config.js            # exports the model name and the shared messages array (starts with a system prompt)
├── agent/
│   └── agent.js         # prompts the user, calls the chat completions API, renders the reply
├── tools/
│   └── index.js         # exports the tool schema array (read, write, bash, edit) sent to the API
└── ui/
    ├── banner.js        # calls showHeader to print the startup banner
    ├── output.js        # spinner, header, thinking, answer, and error rendering helpers
    ├── prompt.js        # interactive text input panel; pushes the user message into messages; handles exit
    └── theme.js         # terminal width, color palette, and panel-drawing function

Dockerfile               # builds a Node LTS Alpine image and runs the app
.vscode/tasks.json       # VS Code task that builds the Docker image then runs it
.env.example              # template for required environment variables
```

## How it works

On startup, `main.js` clears the screen and prints a header banner showing the project name and model.
The main loop then calls `agent()`, which displays an input panel and waits for the user to type a message.
The user's message is pushed into a shared `messages` array and sent to the OpenAI-compatible chat completions API along with the tool schemas.
The model's reply is appended to `messages`, and its thinking (if present) and answer are rendered to the terminal using `marked` for markdown formatting.
The loop repeats until the user types `exit` or cancels the prompt, then the full `messages` array is logged to the console.

## Setup

Create a `.env` file in the project root with the following variables:

```
AI_API_KEY=<your-api-key>
AI_BASE_URL=<your-api-base-url>
```

Build and run with Docker:

```
docker build -t shellfish .
docker run -it --rm --env-file .env shellfish
```

The VS Code task **shellfish: build & run** in `.vscode/tasks.json` runs both commands in sequence.

## Tools

The tool schemas are sent to the API so the model can request tool calls. Their handlers are not implemented yet; only the schemas exist.

| Name  | Description                                              |
| ----- | -------------------------------------------------------- |
| read  | Read the contents of a file at a given path              |
| write | Write content to a file at a given path                  |
| bash  | Execute a shell command                                  |
| edit  | Make precise edits to a file using exact text replacement |
