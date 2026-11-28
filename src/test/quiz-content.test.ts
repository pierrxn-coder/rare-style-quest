import { describe, expect, it } from "vitest";

import { describe as describeProfile, QUESTIONS } from "@/lib/quiz";

describe("quiz content", () => {
  it("offers six short questions with relevant slipper options", () => {
    expect(QUESTIONS).toHaveLength(6);
    expect(QUESTIONS.every(({ title, options }) => title.length < 60 && options.length === 4)).toBe(true);
    expect(QUESTIONS.flatMap(({ options }) => options).some(({ label }) => /chinelo|conforto|praia|leve/i.test(label))).toBe(true);
  });

  it("all results are slipper profiles, not old clothing profiles", () => {
    expect(Object.values(describeProfile).map(({ name }) => name)).toEqual([
      "Conforto sem pressa",
      "Vai com tudo",
      "Clima de verão",
      "Casual com atitude",
    ]);
    expect(Object.values(describeProfile).every(({ pick }) => /chinelo/i.test(pick))).toBe(true);
  });
});
