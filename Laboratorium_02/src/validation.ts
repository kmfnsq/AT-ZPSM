import type { Subject, User } from './data.ts';

function isObject(input: unknown): input is object {
    return typeof input === 'object' && input !== null && !Array.isArray(input);
}

function getField(obj: object, key: string, path: string): unknown {
    if (!(key in obj)) {
        throw new Error(`Brak pola "${path}"`);
    }
    return (obj as Record<string, unknown>)[key];
}

function getString(obj: object, key: string, path: string): string {
    const value = getField(obj, key, path);
    if (typeof value !== 'string') {
        throw new Error(`Pole "${path}" musi być tekstem, otrzymano: ${JSON.stringify(value)}`);
    }
    return value;
}

function getNumber(obj: object, key: string, path: string): number {
    const value = getField(obj, key, path);
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw new Error(`Pole "${path}" musi być skończoną liczbą, otrzymano: ${JSON.stringify(value)}`);
    }
    return value;
}

function toSubject(input: unknown, index: number): Subject {
    const path = `subjects[${index}]`;

    if (!isObject(input)) {
        throw new Error(`Element "${path}" musi być obiektem`);
    }

    return {
        name: getString(input, 'name', `${path}.name`),
        grade: getNumber(input, 'grade', `${path}.grade`),
        weight: getNumber(input, 'weight', `${path}.weight`),
    };
}

export function toUser(input: unknown): User {
    if (!isObject(input)) {
        throw new Error('Dane użytkownika muszą być obiektem');
    }

    const firstName = getString(input, 'firstName', 'firstName');
    const lastName = getString(input, 'lastName', 'lastName');
    const subjects = getField(input, 'subjects', 'subjects');

    if (!Array.isArray(subjects)) {
        throw new Error('Pole "subjects" musi być tablicą');
    }

    return {
        firstName,
        lastName,
        subjects: subjects.map(toSubject),
    };
}