import { describe, expect, it } from "vitest";

import { PROFILES, QUESTIONS } from "@/lib/quiz";

describe("quiz content", () => {
  it("offers six short questions with relevant slipper options", () => {
    expect(QUESTIONS).toHaveLength(6);
    expect(QUESTIONS.every(({ title, options }) => title.length < 60 && options.length === 4)).toBe(true);
    expect(QUESTIONS.flatMap(({ options }) => options).some(({ label }) => /chinelo|conforto|praia|leve/i.test(label))).toBe(true);
  });

  it("all results are slipper profiles, not old clothing profiles", () => {
    expect(Object.values(PROFILES).map(({ id, name, pick }) => ({ id, name, pick }))).toEqual([
      {
        id: "conforto",
        name: "Conforto sem pressa",
        pick: "Um chinelo confortável para a rotina",
      },
      {
        id: "versatil",
        name: "Vai com tudo",
        pick: "Um chinelo versátil para vários momentos",
      },
      {
        id: "casual",
        name: "Clima de verão",
        pick: "Um chinelo leve e prático",
      },
      {
        id: "urbano",
        name: "Casual com atitude",
        pick: "Um chinelo casual com personalidade",
      },
    ]);
    expect(Object.values(PROFILES).every(({ pick }) => /chinelo/i.test(pick))).toBe(true);
  });
});
