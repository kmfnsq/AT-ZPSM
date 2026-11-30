export class Calculator {
	private readonly values: number[] = [];
	private readonly rejected: unknown[] = [];

	constructor(input: unknown[]) {
		this.values = input.filter(this.isUsableNumber);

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


	add()	   : number { return this.values.reduce((acc, elem) => acc + elem, 0); }
	
	subtract() : number {
		const [first, ...rest] = this.values;
		if (first === undefined) return 0;
		return this.values.reduce((acc, elem) => acc - elem, first);
	}
	
	multiply() : number {
		if (this.isEmpty()) return 0;
		return this.values.reduce((acc, elem) => acc * elem, 1); 
	}
	
	divide()   : number {
		const [first, ...rest] = this.values;	
		if (first === undefined) return 0;
		return this.values.reduce((acc, elem, index) => {
			if (elem === 0) {
				console.warn(`Division by zero, skipping... (argument ${index + 2})`);
				return acc;
			}
			return acc / elem
		}, first); 
	}

	min(): number { 
		return this.isEmpty() ? 0 : Math.min(...this.values); 
	}

	max(): number { 
		return this.isEmpty() ? 0 : Math.max(...this.values); 
	}

	mean(): number { 
		return this.isEmpty() ? 0 : this.add() / this.values.length; 
	}
}
