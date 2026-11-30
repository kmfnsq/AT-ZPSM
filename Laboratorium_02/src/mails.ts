export const collections: unknown[] = [
{},
15,
'hello@test.pl',
null,
['aaa', 'bbb', 5],
'admin@gmail.com',
undefined,
'a34@yahoo.com',
'321@a',
'321.pl',
];

export function getMails(item: unknown[]): string[] {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mails: string[] = [];

    for (const item of collections) {
        if (typeof item === 'string') {
            if (emailRegex.test(item)) mails.push(item);
        }
    }

    return mails.sort((a, b) => a.localeCompare(b));
}