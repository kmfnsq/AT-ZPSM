import { getTasks } from './tasks';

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
    numberOfTasks: getTasks('react-native-basics').length,
  },
  {
    id: 'typescript-types',
    name: 'Typy w TypeScript',
    description: 'Aliasy typów, unie i typy generyczne.',
    numberOfTasks: getTasks('typescript-types').length,
  },
  {
    id: 'navigation',
    name: 'Nawigacja w aplikacji',
    description: 'Stos, szuflada i parametry tras.',
    numberOfTasks: getTasks('navigation').length,
  },
];

export function findTest(id: string): TestSummary | undefined {
  return TESTS.find((test) => test.id === id);
}