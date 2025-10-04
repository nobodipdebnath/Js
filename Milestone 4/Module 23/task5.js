const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];

function totalSalaryInMonth(numbers){
    let perMonthSalary = 0;
    for (const number of numbers){
        const yearlySalary = (number.experience * number.increment) + number.starting;
        const monthlySalary = yearlySalary / 12;
        perMonthSalary = perMonthSalary + monthlySalary;
    
    }
    return Math.round(perMonthSalary);
}

const result = totalSalaryInMonth(employees);
console.log('Total salary provide in an month :', result);