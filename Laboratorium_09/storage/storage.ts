import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  termsAccepted: 'quiz.termsAccepted',
} as const;

export async function getJSON<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    // A value written by an older version, or half a value after a crash.
    // A broken entry is treated as no entry - never as a crash.
    await AsyncStorage.removeItem(key);
    return null;
  }
}

export async function setJSON(key: string, value: unknown): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function hasAcceptedTerms(): Promise<boolean> {
    return (await getJSON<boolean>(KEYS.termsAccepted)) === true;
}

export async function acceptTerms(): Promise<void> {
    await setJSON(KEYS.termsAccepted, true);
}