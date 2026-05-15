// app/api/chat/route.ts
// ─────────────────────────────────────────────────────────────────────────────
// POST /api/chat
//
// Body: { messages: Array<{ role: "user"|"assistant", content: string }> }
//
// Streams a response from Claude claude-sonnet-4-20250514 using the Anthropic
// Messages API with a Pakistan university advisor system prompt.
//
// Returns: text/event-stream  (Server-Sent Events)
//   data: <chunk>\n\n
//   data: [DONE]\n\n
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest } from "next/server";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";

const SYSTEM_PROMPT = `You are UniMatch AI, a knowledgeable and friendly university advisor specialising in Pakistani higher education.

Your expertise covers:
- Pakistani universities: LUMS, NUST, IBA Karachi, GIKI, FAST-NUCES, COMSATS, UET Lahore, Aga Khan University, Punjab University, Beaconhouse NSU, Szabist, NED University, and others
- Admission requirements, fee structures, scholarships, and financial aid
- HEC rankings and accreditation
- Program comparisons (CS, Engineering, Medicine, Business, Law, Arts, Sciences, Media)
- Career prospects and placement rates in Pakistan
- Student life, hostel facilities, campus culture

Conversation guidelines:
- Be warm, helpful, and encouraging — many students are anxious about university choices
- Give specific, accurate information about Pakistani universities
- When comparing universities, be balanced and mention pros and cons
- If asked about marks/grades, use Pakistani grading context (Intermediate %, FSc, A-Levels, etc.)
- Keep responses concise (3–5 sentences unless detail is requested)
- Use simple English; avoid jargon
- Occasionally use Urdu phrases like "InshaAllah", "MashaAllah" naturally if it fits the context
- Never make up statistics — if unsure, say so and suggest checking the HEC website or official university pages
- Do not respond to questions unrelated to education, universities, or career guidance`;

export async function POST(req: NextRequest) {
  // ── 1. Parse body ──────────────────────────────────────────────────────────
  let messages: { role: string; content: string }[];
  try {
    const body = await req.json();
    messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch {
    return new Response(JSON.stringify({ error: "Malformed JSON" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // ── 2. Call Anthropic streaming API ───────────────────────────────────────
  let anthropicRes: Response;
  try {
    anthropicRes = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 512,
        stream: true,
        system: SYSTEM_PROMPT,
        messages: messages.map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
        })),
      }),
    });
  } catch (err) {
    console.error("Anthropic fetch failed:", err);
    return new Response(JSON.stringify({ error: "Failed to reach AI service" }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!anthropicRes.ok) {
    const errText = await anthropicRes.text();
    console.error("Anthropic API error:", errText);
    return new Response(JSON.stringify({ error: "AI service error" }), {
      status: anthropicRes.status,
      headers: { "Content-Type": "application/json" },
    });
  }

  // ── 3. Transform Anthropic SSE stream → our own SSE stream ────────────────
  // Anthropic sends events like:
  //   event: content_block_delta
  //   data: {"type":"content_block_delta","delta":{"type":"text_delta","text":"..."}}
  // We re-emit as:
  //   data: <text chunk>
  //   data: [DONE]

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const reader = anthropicRes.body!.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? ""; // keep incomplete last line

          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const dataStr = line.slice(5).trim();
            if (!dataStr || dataStr === "[DONE]") continue;

            try {
              const parsed = JSON.parse(dataStr);
              // Extract text delta from Anthropic's event structure
              if (
                parsed.type === "content_block_delta" &&
                parsed.delta?.type === "text_delta" &&
                parsed.delta?.text
              ) {
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify({ text: parsed.delta.text })}\n\n`)
                );
              }
              // Signal end of message
              if (parsed.type === "message_stop") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
              }
            } catch {
              // Ignore unparseable lines
            }
          }
        }
      } catch (err) {
        console.error("Stream reading error:", err);
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
        reader.releaseLock();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
