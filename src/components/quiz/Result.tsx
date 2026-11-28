import { useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import type { StyleProfile } from "@/lib/quiz";

const SIZES = ["33/34", "35/36", "37/38", "39/40", "41/42", "43/44"] as const;
const CHECKOUT_URL = "https://pay.cakto.com.br/39ekr5t_1350703";

export function Result({
  profile,
  onRestart,
}: {
  profile: StyleProfile;
  onRestart: () => void;
}) {
  const [seconds, setSeconds] = useState(600);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const deadline = Date.now() + 10 * 60 * 1000;
    const updateRemaining = () => {
      setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    };
    updateRemaining();
    const timer = window.setInterval(updateRemaining, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timeText = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  const continueToPayment = () => {
    if (!selectedSize) return;
    window.open(CHECKOUT_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="animate-rise-in space-y-5 px-5 pb-10 pt-6">
      <ProgressBar value={100} />

      <div className="flex items-center justify-center gap-2 text-sm font-bold text-success">
        <CheckCircle2 className="size-5" aria-hidden="true" /> Quiz concluído!
      </div>

      <section className="overflow-hidden rounded-2xl border-2 border-red-600 bg-black text-white shadow-xl">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
          <img
            src="/file_00000000f8f8820ebbb1fce84b01f78a.png"
            alt="Parabéns — chinelos RARE STORE"
            className="block h-full w-full object-contain"
            fetchPriority="high"
          />
        </div>

        <div className="border-t border-red-600/60 px-5 py-4 text-center">
          <h2 className="text-lg font-black text-white">
            Parabéns! Você concluiu o quiz RARE STORE!
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">
            Seu estilo foi identificado. Confira seu perfil e a recomendação para você.
          </p>
          <p className="text-sm font-bold">
            Resultado: <span className="text-red-400">{profile.name}</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">
            Recomendação: {profile.pick}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-gray-300">
            Este resultado é uma indicação de estilo e não confirma premiação.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-red-600 bg-black p-5 text-center text-white shadow-lg" aria-label="Contador visual de dez minutos">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300">Contador visual</p>
        <p className="my-3 text-5xl font-black tabular-nums text-red-500" role="timer" aria-live="off">{timeText}</p>
        <p className="text-xs leading-relaxed text-gray-300">
          Informativo: não representa reserva, prazo garantido ou urgência de pagamento.
        </p>
      </section>

      <section className="rounded-2xl border-2 border-red-600 bg-black p-5 text-white">
        <h2 className="text-xl font-black">Escolha sua numeração</h2>
        <p className="mt-2 text-sm text-gray-300">Selecione o tamanho para continuar:</p>
        <label className="sr-only" htmlFor="shoe-size">Numeração do chinelo</label>
        <select
          id="shoe-size"
          required
          value={selectedSize}
          onChange={(event) => setSelectedSize(event.target.value)}
          className="mt-4 min-h-12 w-full rounded-xl border border-red-600 bg-white p-3 font-bold text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <option value="">Selecione a numeração</option>
          {SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
        </select>
        {selectedSize && <p className="mt-3 text-center font-bold text-red-400">Numeração selecionada: {selectedSize}</p>}
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-xl font-black">Informações de envio</h2>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">Frete informado</span>
          <strong className="text-2xl font-black text-red-500">R$ 25,00</strong>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Confira o produto, a numeração, o frete e o valor total exibidos no checkout antes de pagar. O quiz não confirma premiação.
        </p>
      </section>

      <Button
        type="button"
        variant="hero"
        size="xl"
        className="text-base sm:text-lg"
        disabled={!selectedSize}
        onClick={continueToPayment}
      >
        <ExternalLink aria-hidden="true" /> CONTINUAR PARA O PAGAMENTO
      </Button>
      {!selectedSize && <p className="-mt-3 text-center text-xs text-muted-foreground">Selecione uma numeração para habilitar o pagamento.</p>}

      <Button variant="ghostLine" size="touch" className="w-full" onClick={onRestart}>
        <RotateCcw aria-hidden="true" /> Refazer o quiz
      </Button>
    </div>
  );
}
