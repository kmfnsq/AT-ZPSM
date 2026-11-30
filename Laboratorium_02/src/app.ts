import { Calculator } from "./calculator.ts";
import { printSummary, user, findSubjectByWeight } from "./data.ts";
import { getMails, collections } from "./mails.ts"
import { save, load } from './storage.ts';
import { toUser } from './validation.ts';

// Lab01
const course: string = 'ZPSM';
const year: number = 2026;
console.log(`${course} ${year} - environment is up`);

const calc = new Calculator([2, 'seven', 4, null, 8]);
console.log(calc.add());
console.log(calc.multiply());

// Lab02
printSummary(user);
findSubjectByWeight(user, 1);
console.log(getMails(collections))

const argument = process.argv[2];
const file = argument ?? 'data.json';

try {
    // zapisujemy tylko wtedy, gdy nie podano pliku do testu
    if (argument === undefined) {
        save(user, file);
    }

    const raw = load(file);
    console.log('Odczytane:', JSON.stringify(raw, null, 2));

    const loadedUser = toUser(raw);
    printSummary(loadedUser); // liczy na danych z pliku
} catch (error) {
    console.error(error instanceof Error ? `${error.name}: ${error.message}` : error);
    process.exitCode = 1;
}