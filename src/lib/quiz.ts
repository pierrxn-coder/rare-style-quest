export type ProfileId = "conforto" | "versatil" | "casual" | "urbano";

export interface QuizOption {
  label: string;
  profile: ProfileId;
}

export interface QuizQuestion {
  id: string;
  title: string;
  options: QuizOption[];
}

export interface StyleProfile {
  id: ProfileId;
  name: string;
  tagline: string;
  description: string;
  pick: string;
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "uso",
    title: "Onde você mais usaria seu chinelo?",
    options: [
      { label: "Em casa, sem pressa", profile: "conforto" },
      { label: "Na rua e no dia a dia", profile: "versatil" },
      { label: "Na praia ou na piscina", profile: "casual" },
      { label: "No rolê com os amigos", profile: "urbano" },
    ],
  },
  {
    id: "prioridade",
    title: "O que não pode faltar num chinelo?",
    options: [
      { label: "Conforto pra usar por horas", profile: "conforto" },
      { label: "Combinar com vários looks", profile: "versatil" },
      { label: "Ser leve e fácil de limpar", profile: "casual" },
      { label: "Um visual que chama atenção", profile: "urbano" },
    ],
  },
  {
    id: "cor",
    title: "Qual estilo combina mais com você?",
    options: [
      { label: "Básico e confortável", profile: "conforto" },
      { label: "Vai bem com tudo", profile: "versatil" },
      { label: "Leve, clima de verão", profile: "casual" },
      { label: "Marcante, sem exagero", profile: "urbano" },
    ],
  },
  {
    id: "rotina",
    title: "Como é um dia de folga perfeito?",
    options: [
      { label: "Descansar em casa", profile: "conforto" },
      { label: "Resolver tudo e passear", profile: "versatil" },
      { label: "Curtir um dia ao ar livre", profile: "casual" },
      { label: "Encontrar a galera", profile: "urbano" },
    ],
  },
  {
    id: "sensacao",
    title: "Como você gosta que o chinelo fique no pé?",
    options: [
      { label: "Macio e gostoso de usar", profile: "conforto" },
      { label: "Firme pra acompanhar o dia", profile: "versatil" },
      { label: "Leve pra levar na mochila", profile: "casual" },
      { label: "Com presença no visual", profile: "urbano" },
    ],
  },
  {
    id: "escolha",
    title: "Na hora de escolher, você prefere…",
    options: [
      { label: "Priorizar o conforto", profile: "conforto" },
      { label: "Uma opção pra várias ocasiões", profile: "versatil" },
      { label: "Praticidade pro calor", profile: "casual" },
      { label: "Um modelo com personalidade", profile: "urbano" },
    ],
  },
];

export const PROFILES: Record<ProfileId, StyleProfile> = {
  conforto: {
    id: "conforto",
    name: "Conforto sem pressa",
    tagline: "Seu ritmo pede leveza.",
    description:
      "Você valoriza bem-estar no dia a dia e gosta de um chinelo confortável para relaxar e curtir cada momento.",
    pick: "Um chinelo confortável para a rotina",
  },
  versatil: {
    id: "versatil",
    name: "Vai com tudo",
    tagline: "Prático e pronto pra acompanhar você.",
    description:
      "Você prefere uma escolha fácil de combinar, que acompanhe diferentes planos e momentos do seu dia.",
    pick: "Um chinelo versátil para vários momentos",
  },
  casual: {
    id: "casual",
    name: "Clima de verão",
    tagline: "Leveza pra aproveitar o dia.",
    description:
      "Seu estilo combina com praticidade, momentos ao ar livre e aquela sensação descontraída dos dias de calor.",
    pick: "Um chinelo leve e prático",
  },
  urbano: {
    id: "urbano",
    name: "Casual com atitude",
    tagline: "Conforto também tem presença.",
    description:
      "Você gosta de peças confortáveis com personalidade e escolhe o que combina com seu jeito de sair e curtir.",
    pick: "Um chinelo casual com personalidade",
  },
};

/** Answers are the selected option index per question, or null until answered. */
export type Answers = (number | null)[];

export function emptyAnswers(total = QUESTIONS.length): Answers {
  return Array.from({ length: total }, () => null);
}

/** A question can only be advanced after choosing one of its options. */
export function canAdvance(answers: Answers, index: number): boolean {
  const value = answers[index];
  return typeof value === "number" && value >= 0;
}

/** Progress is based on the number of answered questions. */
export function progressPercent(answers: Answers): number {
  if (answers.length === 0) return 0;
  const answered = answers.filter((answer) => typeof answer === "number").length;
  return Math.round((answered / answers.length) * 100);
}

/** The most frequent answer profile wins; ties go to the most recently selected one. */
export function computeProfile(answers: Answers, questions: QuizQuestion[] = QUESTIONS): ProfileId {
  const profileIds = Object.keys(PROFILES) as ProfileId[];
  const counts = Object.fromEntries(profileIds.map((id) => [id, 0])) as Record<ProfileId, number>;
  const lastSeen = Object.fromEntries(profileIds.map((id) => [id, -1])) as Record<ProfileId, number>;

  answers.forEach((choice, questionIndex) => {
    if (typeof choice !== "number") return;
    const profile = questions[questionIndex]?.options[choice]?.profile;
    if (!profile) return;
    counts[profile] += 1;
    lastSeen[profile] = questionIndex;
  });

  return profileIds.reduce((best, id) => {
    if (counts[id] > counts[best]) return id;
    if (counts[id] === counts[best] && lastSeen[id] > lastSeen[best]) return id;
    return best;
  }, profileIds[0] ?? "conforto");
}
