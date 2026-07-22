"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, Clipboard, Copy, MessageCircleQuestion, Sparkles } from "lucide-react";
import { useState } from "react";
import type { PromptResult } from "@/lib/types";

type ResultsProps = {
  result: PromptResult | null;
  onCopied: () => void;
};

const cardMotion = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

export function Results({ result, onCopied }: ResultsProps) {
  const [isCopied, setIsCopied] = useState(false);

  async function copyPrompt() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result.optimizedPrompt);
      setIsCopied(true);
      onCopied();
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      // Copy is a progressive enhancement; the prompt remains selectable in the code block.
    }
  }

  return (
    <AnimatePresence mode="wait">
      {result && (
        <motion.section
          key={result.optimizedPrompt}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ staggerChildren: 0.1 }}
          className="mx-auto mt-12 w-full max-w-5xl space-y-5"
          aria-live="polite"
        >
          <motion.div variants={cardMotion} transition={{ duration: 0.35 }} className="card-surface overflow-hidden">
            <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <Sparkles className="size-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold tracking-tight text-slate-900 dark:text-white">Optimized Prompt</h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Ready to paste into your AI assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={copyPrompt}
                className="focus-ring inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:self-auto dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {isCopied ? <Check className="size-3.5 text-emerald-600" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                {isCopied ? "Copied" : "Copy prompt"}
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <pre className="max-h-[32rem] overflow-auto whitespace-pre-wrap rounded-2xl border border-slate-100 bg-slate-50 p-4 font-mono text-[13px] leading-6 text-slate-700 sm:p-5 sm:text-sm dark:border-slate-800 dark:bg-[#0b1220] dark:text-slate-200">
                <code>{result.optimizedPrompt}</code>
              </pre>
            </div>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            <motion.article variants={cardMotion} transition={{ duration: 0.35 }} className="card-surface p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  <Clipboard className="size-[18px]" aria-hidden="true" />
                </div>
                <h2 className="font-semibold tracking-tight text-slate-900 dark:text-white">Why This Prompt Is Better</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {result.improvements.map((improvement, index) => (
                  <li key={`${improvement}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 size-[17px] shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </motion.article>

            <motion.article variants={cardMotion} transition={{ duration: 0.35 }} className="card-surface p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  <MessageCircleQuestion className="size-[18px]" aria-hidden="true" />
                </div>
                <h2 className="font-semibold tracking-tight text-slate-900 dark:text-white">Questions That Will Improve It Further</h2>
              </div>
              <ol className="mt-5 space-y-3">
                {result.followUpQuestions.map((question, index) => (
                  <li key={`${question}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    <span className="grid size-5 shrink-0 place-items-center rounded-md border border-slate-300 text-[11px] font-bold text-slate-500 dark:border-slate-600 dark:text-slate-400">{index + 1}</span>
                    <span>{question}</span>
                  </li>
                ))}
              </ol>
            </motion.article>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
