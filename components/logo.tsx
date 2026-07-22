import { Sparkles } from "lucide-react";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5" aria-label="Prompt Doctor">
      <div className="grid size-10 place-items-center rounded-xl bg-blue-600 text-white shadow-glow">
        <Sparkles className="size-5" strokeWidth={2.4} aria-hidden="true" />
      </div>
      {!compact && <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">Prompt Doctor</span>}
    </div>
  );
}
