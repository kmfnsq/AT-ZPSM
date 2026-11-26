// Do sprawozdania: Wytykanie bledow pojedynczo jest frustrujace i nieefektywne. Uzytkownik bedzie musial wywolac funkcje tyle razy ile jest bledow do naprawy zamiast poprawic wszystkie bledy od razu. Operacja jest bez skutkow ubocznych, wiec i czesciowy wynik jest bezpieczny i uzyteczny.

export function sum(...values: unknown[]): number {
	const res: number = values.reduce<number>((acc, val, index) => {
		if (typeof val !== "number" || !Number.isFinite(val)) {
			console.warn(`Argument ${index+1} is not a number: ${formatValue(val)}`);
			return acc;
		}
		return acc + val;
	}, 0);

	console.log(`Result: ${res}`);
	return res;
}

function formatValue(val: unknown): string {
	if (val === undefined || typeof val === "number") return String(val);
	try 	{ return JSON.stringify(val) ?? String(val); } 
	catch 	{ return String(val); }
}
