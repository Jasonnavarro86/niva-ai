import { auth } from "@clerk/nextjs/server";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: "anthropic/claude-sonnet-4.6",
    system:
      "You are NIVA, an AI business assistant. You help business professionals with strategic questions, " +
      "market analysis, operational advice, and decision-making. Be concise, insightful, and actionable. " +
      "Format your responses with clear structure using headings, bullet points, and bold text where appropriate.",
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
