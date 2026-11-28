import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Intro } from "@/components/quiz/Intro";
import { QuestionStep } from "@/components/quiz/QuestionStep";
import { Result } from "@/components/quiz/Result";
import { PROFILES, QUESTIONS, canAdvance, computeProfile, emptyAnswers, progressPercent } from "@/lib/quiz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quiz de chinelos RARE STORE" },
      { name: "description", content: "Responda seis perguntas rápidas e descubra o estilo de chinelo que combina com você." },
      { property: "og:title", content: "Quiz de chinelos RARE STORE" },
      { property: "og:description", content: "Seis perguntas rápidas para descobrir seu perfil de chinelo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuizPage,
});

type Stage = "intro" | "quiz" | "result";

function QuizPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => emptyAnswers());
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const start = () => {
    setStage("quiz");
    setIndex(0);
    setDirection("forward");
    toTop();
  };

  const select = (option: number) => {
    setAnswers((previous) => previous.map((answer, questionIndex) => questionIndex === index ? option : answer));
  };

  const next = () => {
    if (!canAdvance(answers, index)) return;
    setDirection("forward");
    if (index === QUESTIONS.length - 1) setStage("result");
    else setIndex((current) => current + 1);
    toTop();
  };

  const back = () => {
    setDirection("back");
    if (index === 0) setStage("intro");
    else setIndex((current) => current - 1);
    toTop();
  };

  const restart = () => {
    setAnswers(emptyAnswers());
    start();
  };

  const question = QUESTIONS[index];

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg">
      {stage === "intro" && <Intro onStart={start} />}
      {stage === "quiz" && question && (
        <QuestionStep
          question={question}
          index={index}
          total={QUESTIONS.length}
          selected={answers[index] ?? null}
          progress={progressPercent(answers)}
          direction={direction}
          onSelect={select}
          onNext={next}
          onBack={back}
        />
      )}
      {stage === "result" && <Result profile={PROFILES[computeProfile(answers)]} onRestart={restart} />}
    </main>
  );
}
