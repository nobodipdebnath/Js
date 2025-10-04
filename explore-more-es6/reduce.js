const numbers = [4, 6, 7, 9, 53, 77];

const total = numbers.reduce((previous, current) => previous + current, 0)
console.log(total);

const sum = numbers.reduce((p, c) => p + c, 0);
console.log(sum);