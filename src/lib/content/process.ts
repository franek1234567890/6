export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Kontakt",
    description: "Opowiadasz mi o swoim pomyśle i potrzebach.",
  },
  {
    step: "02",
    title: "Planowanie",
    description:
      "Ustalamy zakres projektu, materiały, styl i oczekiwany efekt.",
  },
  {
    step: "03",
    title: "Montaż",
    description: "Przygotowuję montaż i dopracowuję szczegóły.",
  },
  {
    step: "04",
    title: "Poprawki",
    description: "Wprowadzamy uzgodnione zmiany.",
  },
  {
    step: "05",
    title: "Odbiór",
    description: "Otrzymujesz gotowy materiał przygotowany do publikacji.",
  },
];
