export type Subject = {
    name: string;
    grade: number;
    weight: number;
};

export type User = {
    firstName: string;
    lastName: string;
    subjects: Subject[];
};

export const user: User = {
    firstName: "Anna",
    lastName: "Kowalska",
    subjects: [
        {name: `Advanced Mobile Programming`, grade: 4.5, weight: 3},
        {name: `Databases`, grade: 4.0, weight: 2},
        {name: `Physical Education`, grade: 5.0, weight: 1}
    ]
}

export function printSummary(user: User) {
    const {firstName, lastName, subjects} = user;
    
    const { total, totalWeight } = subjects.reduce(
        (acc, { grade, weight }) => ({
            total: acc.total + grade * weight,
            totalWeight: acc.totalWeight + weight,
        }),
        { total: 0, totalWeight: 0 }
    );

    let average : number = 0;
    if (totalWeight !== 0) average = total / totalWeight; 

    console.log(`${firstName} ${lastName} - weighted average: ${average.toFixed(2)}`);
}