
import { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import type { StyleProfile } from "@/lib/quiz";

export function Result({
  profile,
  onRestart,
}: {
  profile: StyleProfile;
  onRestart: () => void;
}) {
  const [seconds, setSeconds] = useState(600);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = window.setInterval(() => {
      setSeconds((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [seconds]);

  const minutesText = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secondsText = String(seconds % 60).padStart(2, "0");

  return (
    <div className="animate-rise-in space-y-5 px-5 pb-10 pt-6">
      <ProgressBar value={100} />

      <div className="flex items-center justify-center gap-2 text-sm font-bold text-success">
        <CheckCircle2 className="size-5" />
        Quiz concluído!
      </div>

      <section className="overflow-hidden rounded-2xl border border-red-600 bg-black text-center text-white shadow-xl">
        <div className="bg-red-600 px-4 py-3">
          <p className="text-xs font-black uppercase tracking-[0.25em]">
            RARE STORE
          </p>
        </div>

        <div className="p-5">
          <p className="text-5xl">🎉</p>

          <h1 className="mt-3 text-4xl font-black uppercase">
            Parabéns!
          </h1>

          <p className="mt-3 text-lg font-bold">
            Você chegou até o final do quiz!
          </p>

          <p className="mt-2 text-sm leading-relaxed text-gray-300">
            Sua participação foi concluída. Agora confira os modelos
            de chinelo e as informações de envio.
          </p>

          <img
            src="/chinelo.png"
            alt="Chinelos preto e branco da divulgação"
            className="mx-auto mt-5 max-h-72 w-full rounded-xl object-contain"
          />

          <p className="mt-4 text-xs text-gray-400">
            Resultado do seu perfil: {profile.name}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-red-600 bg-black p-5 text-center text-white shadow-lg">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300">
          Tempo para concluir
        </p>

        <div className="my-4 flex items-center justify-center gap-2">
          <div className="min-w-20 rounded-xl bg-red-600 px-4 py-3">
            <p className="text-4xl font-black tabular-nums">
              {minutesText}
            </p>
            <p className="text-[10px] uppercase">Minutos</p>
          </div>

          <span className="text-3xl font-black text-red-500">:</span>

          <div className="min-w-20 rounded-xl bg-red-600 px-4 py-3">
            <p className="text-4xl font-black tabular-nums">
              {secondsText}
            </p>
            <p className="text-[10px] uppercase">Segundos</p>
          </div>
        </div>

        <p className="text-xs text-gray-300">
          {seconds > 0
            ? "Confira as informações antes de continuar."
            : "O contador terminou. Confira a disponibilidade antes de continuar."}
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-xl font-black">
          📦 Informações de envio
        </h2>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Valor do frete
          </span>

          <strong className="text-2xl font-black text-red-500">
            R$ 25,00
          </strong>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          O valor informado é referente ao envio de uma compra.
          Confira as condições e o valor total antes de realizar
          qualquer pagamento. O pagamento do frete não garante
          premiação no sorteio.
        </p>
      </section>

      <Button
        variant="ghostLine"
        size="touch"
        className="w-full"
        onClick={onRestart}
      >
        <RotateCcw /> Refazer o quiz
      </Button>
    </div>
  );
}
