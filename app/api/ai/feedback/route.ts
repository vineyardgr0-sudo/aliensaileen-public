import OpenAI from "openai";
import { SYSTEM_PROMPT } from "@/lib/ai/prompt";
import { validateFeedbackRequest } from "@/lib/ai/validation";
import { requireAuthenticatedUser } from "@/lib/auth/requireUser";
import { rateLimiter } from "@/lib/security/rateLimit";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 32_000;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_REQUEST_BYTES) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  const user = await requireAuthenticatedUser();
  if (!user) {
    return Response.json({ error: "Authentication required." }, { status: 401 });
  }

  const limit = await rateLimiter.consume(`ai-feedback:${user.id}`);
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const validation = validateFeedbackRequest(body);
  if (!validation.ok) {
    return Response.json(
      { error: validation.error },
      { status: validation.status },
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "AI feedback is not configured." },
      { status: 503 },
    );
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const { relationship, context, messages } = validation.data;
    const conversation = messages
      .map((message) => `${message.role}: ${message.content}`)
      .join("\n");
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      instructions: SYSTEM_PROMPT,
      input: [
        `Relationship: ${relationship}`,
        `Context: ${context ?? "Not provided"}`,
        conversation,
      ].join("\n\n"),
      max_output_tokens: 500,
    });

    return Response.json({
      feedback: response.output_text || "No feedback was generated.",
      remaining: limit.remaining,
    });
  } catch {
    return Response.json(
      { error: "AI feedback is temporarily unavailable." },
      { status: 502 },
    );
  }
}

