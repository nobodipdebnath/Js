const numbers = [4, 5, 6, 7, 8, 66];

const total = numbers.reduce((Prev, current) => Prev + current, 0);
console.log(total);

const sum = numbers.reduce((num1, num2) => num1 + num2, 0);
console.log(sum);