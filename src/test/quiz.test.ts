import { describe, expect, it } from "vitest";

import { QUESTIONS, PROFILES, canAdvance, computeProfile, emptyAnswers, progressPercent } from "@/lib/quiz";

describe("quiz rules", () => {
  it("blocks advancing until the current question has an answer", () => {
    const answers = emptyAnswers();
    expect(canAdvance(answers, 0)).toBe(false);
    answers[0] = 2;
    expect(canAdvance(answers, 0)).toBe(true);
    expect(canAdvance(answers, 1)).toBe(false);
  });

  it("tracks progress from zero to completion across all six questions", () => {
    const answers = emptyAnswers();
    expect(answers).toHaveLength(6);
    expect(progressPercent(answers)).toBe(0);
    answers[0] = 0;
    expect(progressPercent(answers)).toBe(17);
    const complete = QUESTIONS.map(() => 1);
    expect(progressPercent(complete)).toBe(100);
  });

  it("has six slipper-related questions with four valid answer options each", () => {
    expect(QUESTIONS).toHaveLength(6);
    for (const question of QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.title.toLowerCase()).not.toContain("natal");
      expect(question.options.every((option) => option.profile in PROFILES)).toBe(true);
    }
  });

  it("computes the matching chinelo profile and resolves ties by the latest answer", () => {
    expect(computeProfile([0, 0, 0, 0, 0, 0])).toBe("conforto");
    expect(computeProfile([1, 1, 1, 1, 1, 1])).toBe("versatil");
    expect(computeProfile([2, 2, 2, 2, 2, 2])).toBe("casual");
    expect(computeProfile([3, 3, 3, 3, 3, 3])).toBe("urbano");
    expect(computeProfile([0, 1, 2, 3, 0, 1])).toBe("versatil");
  });

  it("uses the requested names and chinelo recommendations for all four profiles", () => {
    expect(PROFILES.conforto.name).toBe("Conforto sem pressa");
    expect(PROFILES.versatil.name).toBe("Vai com tudo");
    expect(PROFILES.casual.name).toBe("Clima de verão");
    expect(PROFILES.urbano.name).toBe("Casual com atitude");

    expect(PROFILES.conforto.pick).toBe("Um chinelo confortável para a rotina");
    expect(PROFILES.versatil.pick).toBe("Um chinelo versátil para vários momentos");
    expect(PROFILES.casual.pick).toBe("Um chinelo leve e prático");
    expect(PROFILES.urbano.pick).toBe("Um chinelo casual com personalidade");
  });
});
