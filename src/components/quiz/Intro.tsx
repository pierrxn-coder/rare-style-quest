import { Gift, ShieldCheck, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RulesDrawer } from "@/components/quiz/RulesDrawer";
import { PROMO } from "@/lib/promo";
import { QUESTIONS } from "@/lib/quiz";

export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="animate-rise-in px-5 pt-6 sm:px-7 sm:pt-8">
      <header className="intro-hero rounded-2xl border px-5 py-9 text-center text-white sm:px-8 sm:py-12">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-red-400">RARE STORE</p>
        <h1 className="mt-3 text-display text-4xl sm:text-5xl">Qual é seu estilo de chinelo?</h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-gray-300 sm:text-base">
          Responda {QUESTIONS.length} perguntas rápidas e descubra qual estilo combina mais com você.
        </p>
      </header>

      <div className="mt-5 space-y-4 pb-8 sm:mt-6 sm:space-y-5">
        <ul className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold uppercase tracking-wide text-muted-foreground sm:gap-3 sm:text-xs">
          <li className="quiz-benefit flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3"><Zap className="size-4 text-primary-glow" aria-hidden="true" /> Rapidinho</li>
          <li className="quiz-benefit flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3"><ShieldCheck className="size-4 text-primary-glow" aria-hidden="true" /> Sem cadastro</li>
          <li className="quiz-benefit flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3"><Gift className="size-4 text-primary-glow" aria-hidden="true" /> Resultado na hora</li>
        </ul>
        <Button variant="hero" size="xl" onClick={onStart}>Começar o quiz</Button>
        <RulesDrawer />
        <p className="px-1 text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
          O resultado mostra seu perfil de preferência. Ele não confirma premiação nem altera as regras da promoção.
          Confira as informações oficiais da {PROMO.storeName}.
        </p>
      </div>
    </div>
  );
}
