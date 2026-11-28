 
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
  const [selectedSize, setSelectedSize] = useState("");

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

      {/* MENSAGEM DE PARABÉNS */}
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
            Você concluiu o quiz RARE STORE! Seu estilo foi identificado. Confira seu resultado e escolha a numeração do chinelo que deseja comprar.
          </p>

          <p className="mt-2 text-sm leading-relaxed text-gray-300">
            Sua participação foi concluída.
            Confira os modelos e as informações de envio.
          </p>

          <img
            src="/chinelo.png"
            alt="Modelos de chinelo da divulgação"
            className="mx-auto mt-5 max-h-72 w-full rounded-xl object-contain"
          />

          <p className="mt-4 text-xs text-gray-400">
            Seu perfil: {profile.name}
          </p>
        </div>
      </section>

      {/* CRONÔMETRO */}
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
            ? "Contagem apenas informativa: não representa reserva nem prazo obrigatório."
            : "Contagem encerrada. Este contador é apenas informativo e não representa reserva nem prazo obrigatório."}
        </p>
      </section>

      {/* ESCOLHA DA NUMERAÇÃO */}
      <section className="rounded-2xl border-2 border-red-600 bg-black p-5 text-white">

        <h2 className="text-xl font-black">
          👟 Escolha sua numeração
        </h2>

        <p className="mt-2 text-sm text-gray-300">
          Selecione o tamanho desejado:
        </p>

        <select
          value={selectedSize}
          onChange={(event) => setSelectedSize(event.target.value)}
          className="mt-4 w-full rounded-xl border border-red-600 bg-white p-4 font-bold text-black"
        >
          <option value="">Selecione a numeração</option>
          <option value="33/34">33/34</option>
          <option value="35/36">35/36</option>
          <option value="37/38">37/38</option>
          <option value="39/40">39/40</option>
          <option value="41/42">41/42</option>
          <option value="43/44">43/44</option>
        </select>

        {selectedSize && (
          <p className="mt-3 text-center font-bold text-red-400">
            Numeração selecionada: {selectedSize}
          </p>
        )}
      </section>

      {/* INFORMAÇÕES DO FRETE */}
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

<a
  href="https://pay.cakto.com.br/39ekr5t_1350703"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-5 block w-full rounded-xl bg-red-600 px-5 py-4 text-center font-black text-white"
>
  Continuar para o pagamento
</a>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          O valor informado é referente ao envio de uma compra.
          Confira as condições e o valor total antes de realizar
          qualquer pagamento. O pagamento do frete não garante
          premiação no sorteio.
        </p>
      </section>

      {/* REFAZER QUIZ */}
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
