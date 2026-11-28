import { Gift, ShieldCheck, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RulesDrawer } from "@/components/quiz/RulesDrawer";
import { PROMO } from "@/lib/promo";
import { QUESTIONS } from "@/lib/quiz";

export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="animate-rise-in px-5 pt-6">
      <header className="rounded-2xl border border-red-600 bg-black px-5 py-8 text-center text-white shadow-xl">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-red-400">RARE STORE</p>
        <h1 className="mt-3 text-display text-4xl">Qual é seu estilo de chinelo?</h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-300">
          Responda {QUESTIONS.length} perguntas rápidas e descubra qual estilo combina mais com você.
        </p>
      </header>

      <div className="mt-4 space-y-4 pb-8">
        <ul className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          <li className="flex flex-col items-center gap-1 rounded-lg bg-surface py-3">
            <Zap className="size-4 text-primary-glow" /> Rapidinho
          </li>
          <li className="flex flex-col items-center gap-1 rounded-lg bg-surface py-3">
            <ShieldCheck className="size-4 text-primary-glow" /> Sem cadastro
          </li>
          <li className="flex flex-col items-center gap-1 rounded-lg bg-surface py-3">
            <Gift className="size-4 text-primary-glow" /> Resultado na hora
          </li>
        </ul>
        <Button variant="hero" size="xl" onClick={onStart}>
          Começar o quiz
        </Button>
        <RulesDrawer />
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          O resultado mostra seu perfil de preferência. Ele não confirma premiação nem altera as regras da promoção.
          Confira as informações oficiais da {PROMO.storeName}.
        </p>
      </div>
    </div>
  );
}
