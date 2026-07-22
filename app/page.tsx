"use client";

import { motion } from "framer-motion";
import { ArrowDown, ShieldCheck, WandSparkles } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { PromptForm } from "@/components/prompt-form";
import { Results } from "@/components/results";
import { ThemeToggle } from "@/components/theme-toggle";
import { Toast } from "@/components/toast";
import type { PromptResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<PromptResult | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function handleResult(nextResult: PromptResult) {
    setResult(nextResult);
    window.setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] overflow-hidden bg-gradient-to-b from-blue-50 via-[#f8fafc] to-transparent dark:from-blue-950/30 dark:via-[#080d18]">
        <div className="absolute left-1/2 top-[-17rem] size-[39rem] -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute right-[7%] top-28 size-48 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/10" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <ThemeToggle />
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-10 pt-12 text-center sm:px-8 sm:pt-20 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/75 px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300"
        >
          <WandSparkles className="size-3.5" aria-hidden="true" />
          A sharper prompt starts here
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl dark:text-white"
        >
          Prompt Doctor for <span className="text-blue-600 dark:text-blue-400">more useful AI conversations.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300"
        >
          Turn ordinary prompts into expert-level prompts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 w-full"
        >
          <PromptForm onResult={handleResult} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" /> Your prompt is processed securely</span>
          <span className="hidden h-3 w-px bg-slate-300 sm:block dark:bg-slate-700" />
          <span>Clearer inputs. Better outputs.</span>
        </motion.div>
      </section>

      <div id="results" className="scroll-mt-6 px-5 pb-16 sm:px-8">
        <Results result={result} onCopied={() => setToast("Optimized prompt copied to clipboard") } />
      </div>

      {!result && (
        <div className="mx-auto mb-12 flex w-full max-w-6xl justify-center px-5 text-slate-400 dark:text-slate-600" aria-hidden="true">
          <ArrowDown className="size-5 animate-bounce" />
        </div>
      )}

      <footer className="border-t border-slate-200/80 px-5 py-7 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        Built with OpenAI Responses API
      </footer>

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
