"use client";

import { ArrowUp, CornerDownLeft, LoaderCircle, Sparkles } from "lucide-react";
import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import type { PromptResult } from "@/lib/types";

const EXAMPLES = [
  "Write me a workout plan.",
  "Help me plan a trip to Japan.",
  "Explain machine learning to me.",
];

type PromptFormProps = {
  onResult: (result: PromptResult) => void;
};

export function PromptForm({ onResult }: PromptFormProps) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  async function improvePrompt(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const cleanPrompt = prompt.trim();

    if (!cleanPrompt || isLoading) return;

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: cleanPrompt }),
      });

      const data = (await response.json()) as PromptResult & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Unable to improve this prompt.");
      }

      onResult(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      void improvePrompt();
    }
  }

  function useExample(example: string) {
    setPrompt(example);
    setError(null);
    textareaRef.current?.focus();
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <form onSubmit={improvePrompt} className="card-surface relative overflow-hidden p-3 sm:p-4">
        <div className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/80 to-transparent" />
        <label htmlFor="prompt" className="sr-only">
          Your prompt
        </label>
        <textarea
          ref={textareaRef}
          id="prompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={6000}
          rows={7}
          placeholder="Example: Write me a workout plan."
          className="focus-ring min-h-40 w-full resize-y rounded-2xl border-0 bg-transparent px-3 py-3 text-base leading-7 text-slate-800 placeholder:text-slate-400 sm:px-4 sm:text-[17px] dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 px-1 pt-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <span>{prompt.length.toLocaleString()} / 6,000</span>
            <span className="hidden h-3 w-px bg-slate-200 sm:block dark:bg-slate-700" />
            <span className="hidden items-center gap-1 sm:flex">
              <CornerDownLeft className="size-3" aria-hidden="true" />
              Ctrl + Enter
            </span>
          </div>
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
          >
            {isLoading ? (
              <>
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                Analyzing your prompt...
              </>
            ) : (
              <>
                <Sparkles className="size-4" aria-hidden="true" />
                Improve Prompt
                <ArrowUp className="size-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-center text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Try an example:</span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => useExample(example)}
            className="focus-ring rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/50 dark:hover:text-blue-300"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
