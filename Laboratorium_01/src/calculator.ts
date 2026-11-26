// Lodash jest zbedny, zwiekszajac jedynie ilosc bibliotek i rozmiaru projektu bez zadnej korzysci. Jest to dlatego ze funkcje filter map i reduce ktore uzywamy z tego pakietu sa wbudowane natywnie w standard ECMAScript od ES5/ES2015

import filter from "lodash/filter.js"
import reduce from "lodash/reduce.js"

export class Calculator {
	private readonly values: number[] = [];
	private readonly rejected: unknown[] = [];

	constructor(input: unknown[]) {
		this.values = filter(input, this.isUsableNumber);

		input.forEach((elem, index) => {
			if (!this.isUsableNumber(elem)) {
				this.rejected.push(elem);
				console.warn(`Argument ${index + 1} is not a number: ${this.formatValue(elem)}`);
			}
		});
	}

	private isEmpty() {
		return (this.values.length === 0)
	}

	private isUsableNumber(val: unknown): val is number {
		return typeof val === "number" && Number.isFinite(val);
	}

	private formatValue(val: unknown): string {
        	if (val === undefined || typeof val === "number") return String(val);
        	try     { return JSON.stringify(val) ?? String(val); }
        	catch   { return String(val); }
	}


	add()	   : number { return reduce(this.values, (acc, elem) => acc + elem, 0); }
	
	subtract() : number {
		const [first, ...rest] = this.values;
		if (first === undefined) return 0;
		return reduce(this.values, (acc, elem) => acc - elem, first);
	}
	
	multiply() : number {
		if (this.isEmpty()) return 0;
		return reduce(this.values, (acc, elem) => acc * elem, 1); 
	}
	
	divide()   : number {
		const [first, ...rest] = this.values;	
		if (first === undefined) return 0;
		return reduce(rest, (acc, elem, index) => {
			if (elem === 0) {
				console.warn(`Division by zero, skipping... (argument ${index + 2})`);
				return acc;
			}
			return acc / elem
		}, first); 
	}
}
