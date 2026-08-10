export const MAX_MESSAGES = 12;
export const MAX_MESSAGE_LENGTH = 1_000;
export const MAX_TOTAL_MESSAGE_LENGTH = 6_000;
export const MAX_CONTEXT_LENGTH = 500;

const allowedRoles = new Set(["user", "assistant"]);
const allowedRelationships = new Set(["friend", "manager", "partner"]);

export interface FeedbackMessage {
  role: "user" | "assistant";
  content: string;
}

export interface FeedbackRequest {
  relationship: "friend" | "manager" | "partner";
  context?: string;
  messages: FeedbackMessage[];
}

export type ValidationResult =
  | { ok: true; data: FeedbackRequest }
  | { ok: false; status: 400 | 413; error: string };

export function validateFeedbackRequest(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, status: 400, error: "Invalid request." };
  }

  const body = input as Record<string, unknown>;
  if (
    typeof body.relationship !== "string" ||
    !allowedRelationships.has(body.relationship)
  ) {
    return { ok: false, status: 400, error: "Invalid relationship." };
  }

  if (
    body.context !== undefined &&
    (typeof body.context !== "string" ||
      body.context.length > MAX_CONTEXT_LENGTH)
  ) {
    return { ok: false, status: 413, error: "Context is too long." };
  }

  if (
    !Array.isArray(body.messages) ||
    body.messages.length === 0 ||
    body.messages.length > MAX_MESSAGES
  ) {
    return { ok: false, status: 400, error: "Invalid message list." };
  }

  let totalLength = 0;
  const messages: FeedbackMessage[] = [];

  for (const candidate of body.messages) {
    if (!candidate || typeof candidate !== "object") {
      return { ok: false, status: 400, error: "Invalid message." };
    }

    const message = candidate as Record<string, unknown>;
    if (
      typeof message.role !== "string" ||
      !allowedRoles.has(message.role) ||
      typeof message.content !== "string" ||
      message.content.trim().length === 0
    ) {
      return { ok: false, status: 400, error: "Invalid message." };
    }

    if (message.content.length > MAX_MESSAGE_LENGTH) {
      return { ok: false, status: 413, error: "Message is too long." };
    }

    totalLength += message.content.length;
    if (totalLength > MAX_TOTAL_MESSAGE_LENGTH) {
      return {
        ok: false,
        status: 413,
        error: "Conversation is too long.",
      };
    }

    messages.push({
      role: message.role as FeedbackMessage["role"],
      content: message.content,
    });
  }

  return {
    ok: true,
    data: {
      relationship: body.relationship as FeedbackRequest["relationship"],
      context: body.context as string | undefined,
      messages,
    },
  };
}

