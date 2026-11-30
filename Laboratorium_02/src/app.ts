import { Calculator } from "./calculator.ts";
import { printSummary, user, findSubjectByWeight } from "./data.ts";
import { getMails, collections } from "./mails.ts"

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