export type TestSummary = {
  id: string;
  name: string;
  description: string;
  numberOfTasks: number;
};

export const TESTS: TestSummary[] = [
  {
    id: 'react-native-basics',
    name: 'Podstawy React Native',
    description: 'Komponenty, style i układ flexbox.',
    numberOfTasks: 10,
  },
  {
    id: 'typescript-types',
    name: 'Typy w TypeScript',
    description: 'Aliasy typów, unie i typy generyczne.',
    numberOfTasks: 8,
  },
  {
    id: 'navigation',
    name: 'Nawigacja w aplikacji',
    description: 'Stos, szuflada i parametry tras.',
    numberOfTasks: 6,
  },
];

export function findTest(id: string): TestSummary | undefined {
  return TESTS.find((test) => test.id === id);
}