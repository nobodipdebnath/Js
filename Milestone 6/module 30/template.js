const first = 'jaan';
const last = 'pakhi';
const greet = 'potas potas';
const name = first + ' ' + last + ' ' + greet;

console.log(name);

const a = 10;
const b = 20;

const result = 'The sum of ' + a + ' and ' + b + ' is ' + (a +b);
console.log(result);


const math =`
    The sum of ${a} and ${b} is ${a + b}
`;
console.log(math);


const email = `
    nobodipdebnath453@gmaol
    .com
`;
console.log(email);

const numbers = [45, 56, 75];

const number = `number one is : ${numbers[0]} and number two is : ${numbers[2]}`
console.log(number);

const students = {
    name : 'John ABraham',
    age : 21,
    class : 'Seven',
};
const student =`Student name is : ${students.name} age : ${students.age} class :${students.class}
`;
console.log(student);