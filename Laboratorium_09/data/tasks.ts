export type Answer = {
  content: string;
  isCorrect: boolean;
};

export type Task = {
  question: string;
  answers: Answer[];
  duration: number;
};

export const TASKS: Record<string, Task[]> = {
  'react-native-basics': [
    {
      question: 'Który komponent React Native służy do wyświetlania tekstu?',
      duration: 20,
      answers: [
        { content: 'Label', isCorrect: false },
        { content: 'Text', isCorrect: true },
        { content: 'Paragraph', isCorrect: false },
        { content: 'Span', isCorrect: false },
      ],
    },
    {
      question: 'Jaka jest domyślna wartość flexDirection w React Native?',
      duration: 25,
      answers: [
        { content: 'row', isCorrect: false },
        { content: 'row-reverse', isCorrect: false },
        { content: 'column', isCorrect: true },
        { content: 'column-reverse', isCorrect: false },
      ],
    },
    {
      question: 'Którego komponentu użyjesz do wydajnego wyświetlania długiej listy?',
      duration: 20,
      answers: [
        { content: 'Pressable', isCorrect: false },
        { content: 'ActivityIndicator', isCorrect: false },
        { content: 'StatusBar', isCorrect: false },
        { content: 'FlatList', isCorrect: true },
      ],
    },
  ],
  'typescript-types': [
    {
      question: 'Co oznacza znak ? w polu typu { name?: string }?',
      duration: 25,
      answers: [
        { content: 'Pole jest opcjonalne', isCorrect: true },
        { content: 'Pole jest tylko do odczytu', isCorrect: false },
        { content: 'Pole zawsze jest null', isCorrect: false },
        { content: 'Pole jest generyczne', isCorrect: false },
      ],
    },
    {
      question: 'Który zapis oznacza unię typów?',
      duration: 20,
      answers: [
        { content: 'string & number', isCorrect: false },
        { content: 'string | number', isCorrect: true },
        { content: 'string, number', isCorrect: false },
        { content: 'string => number', isCorrect: false },
      ],
    },
    {
      question: 'Jak zapisać tablicę liczb?',
      duration: 20,
      answers: [
        { content: '[number]', isCorrect: false },
        { content: 'array(number)', isCorrect: false },
        { content: 'number{}', isCorrect: false },
        { content: 'number[]', isCorrect: true },
      ],
    },
  ],
  navigation: [
    {
      question: 'Która metoda zastępuje bieżący ekran, tak że Wstecz do niego nie wraca?',
      duration: 25,
      answers: [
        { content: 'navigate', isCorrect: false },
        { content: 'goBack', isCorrect: false },
        { content: 'replace', isCorrect: true },
        { content: 'openDrawer', isCorrect: false },
      ],
    },
    {
      question: 'Jak ekran odczytuje parametry swojej trasy?',
      duration: 20,
      answers: [
        { content: 'route.params', isCorrect: true },
        { content: 'navigation.state', isCorrect: false },
        { content: 'props.query', isCorrect: false },
        { content: 'useParams()', isCorrect: false },
      ],
    },
    {
      question: 'Który nawigator pokazuje menu wysuwane z boku ekranu?',
      duration: 20,
      answers: [
        { content: 'Bottom Tabs', isCorrect: false },
        { content: 'Native Stack', isCorrect: false },
        { content: 'Modal', isCorrect: false },
        { content: 'Drawer', isCorrect: true },
      ],
    },
  ],
};

export function getTasks(testId: string): Task[] {
  return TASKS[testId] ?? [];
}