import OpenAI from "openai";
import "dotenv/config";

const apiKey = process.env.AI_API_KEY;
const baseURL = process.env.AI_BASE_URL;

if (!apiKey || !baseURL) {
  throw new Error(
    "Please set the AI_API_KEY and AI_BASE_URL environment variables.",
  );
}

// const client = new OpenAI({
//   apiKey,
//   baseURL,
// });

const client = "Nice";

export default client;
