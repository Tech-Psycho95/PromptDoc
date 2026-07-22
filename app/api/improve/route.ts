import { NextResponse } from "next/server";
import type { PromptResult } from "@/lib/types";

export const runtime = "nodejs";

const systemPrompt = `You are an expert prompt engineer.

Rewrite the user's prompt into the best possible version.

Return JSON in exactly this format:

{
  "optimizedPrompt": "...",
  "improvements": ["...", "...", "..."],
  "followUpQuestions": ["...", "...", "..."]
}

Improve clarity, specificity, structure, and usefulness while preserving the user's intent. Write 3 to 5 concise improvements and exactly 3 helpful follow-up questions. Do not include markdown. Return only valid JSON.`;

const responseSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    optimizedPrompt: { type: "string" },
    improvements: {
      type: "array",
      minItems: 3,
      maxItems: 5,
      items: { type: "string" },
    },
    followUpQuestions: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: { type: "string" },
    },
  },
  required: ["optimizedPrompt", "improvements", "followUpQuestions"],
};

function getOutputText(response: { output_text?: unknown; output?: unknown[] }) {
  if (typeof response.output_text === "string") return response.output_text;

  if (Array.isArray(response.output)) {
    return response.output
      .flatMap((item) => {
        if (!item || typeof item !== "object" || !("content" in item) || !Array.isArray(item.content)) return [];
        return item.content;
      })
      .map((content) => {
        if (!content || typeof content !== "object" || !("text" in content)) return "";
        return typeof content.text === "string" ? content.text : "";
      })
      .join("");
  }

  return "";
}

function isValidResult(value: unknown): value is PromptResult {
  if (!value || typeof value !== "object") return false;
  const result = value as PromptResult;
  return (
    typeof result.optimizedPrompt === "string" &&
    result.optimizedPrompt.trim().length > 0 &&
    Array.isArray(result.improvements) &&
    result.improvements.length >= 3 &&
    result.improvements.length <= 5 &&
    result.improvements.every((item) => typeof item === "string") &&
    Array.isArray(result.followUpQuestions) &&
    result.followUpQuestions.length === 3 &&
    result.followUpQuestions.every((item) => typeof item === "string")
  );
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: "Server configuration is missing." }, { status: 500 });
  }

  try {
    const body = (await request.json()) as { prompt?: unknown };
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";

    if (!prompt || prompt.length > 6000) {
      return NextResponse.json({ error: "Please provide a prompt between 1 and 6,000 characters." }, { status: 400 });
    }

    const openAIResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        input: [
          {
            role: "system",
            content: [{ type: "input_text", text: systemPrompt }],
          },
          {
            role: "user",
            content: [{ type: "input_text", text: `User prompt:\n${prompt}` }],
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "prompt_doctor_result",
            strict: true,
            schema: responseSchema,
          },
        },
      }),
    });

    if (!openAIResponse.ok) {
      console.error("OpenAI Responses API error", openAIResponse.status, await openAIResponse.text());
      return NextResponse.json({ error: "Unable to improve the prompt." }, { status: 502 });
    }

    const payload = (await openAIResponse.json()) as { output_text?: unknown; output?: unknown[] };
    const outputText = getOutputText(payload);
    const result: unknown = JSON.parse(outputText);

    if (!isValidResult(result)) {
      throw new Error("The model returned an invalid result shape.");
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Prompt improvement failed", error);
    return NextResponse.json({ error: "Unable to improve the prompt." }, { status: 500 });
  }
}
