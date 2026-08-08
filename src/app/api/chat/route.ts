import { groq } from "@ai-sdk/groq";
import { streamText, convertToModelMessages, type UIMessage } from "ai";

export const runtime = "edge";
export const maxDuration = 30;

const SYSTEM_PROMPT = `You are a helpful, precise AI assistant embedded in a chat product called Signal.
Answer clearly and concisely. Use markdown formatting (code blocks, lists, headings) when it improves readability.`;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model:groq("llama-3.3-70b-versatile"),
      system: SYSTEM_PROMPT,
      messages: convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (err) {
    console.error("Chat API error:", err);
    return new Response(
      JSON.stringify({ error: "Something went wrong talking to the model." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
