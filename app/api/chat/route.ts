import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const conversation = body.messages
    .map(
      (msg: any) =>
        `${msg.sender}: ${msg.text}`
    )
    .join("\n");

  const prompt = `
You are an AI Shopping Assistant.

Rules:
- Help users.
- Be polite.
- Never invent prices.
- If you don't know, say you don't know.

Conversation:

${conversation}

AI:
`;

  const response = await fetch(
    "http://localhost:11434/api/generate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen2.5:1.5b",
        prompt: prompt,
        stream: false,
      }),
    }
  );

  const data = await response.json();

  return NextResponse.json({
    reply: data.response,
  });
}