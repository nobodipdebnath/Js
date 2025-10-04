const def = (num1, num2) => num1 - num2;

const multiply = (num1, num2, num3) => num1 * num2 * num3;

const getAge = (person) => person.age;

const student = {
    name: 'Nobodip debnath',
    age: 19
}
const age = getAge(student);
console.log(age);
console.log(def(7,3));

const getThird = numbers => numbers[2];

const third = getThird([5, 9, 8, 56, 46]);
console.log(third);

const doubleIt = num = num * 2;


const getPI = ()=> Math.PI;
console.log(getPI());


const doMath = (x, y, z) => {
    const sum = x + y + z;
    const mul = x * y * z;
    const result = sum + mul;

    return result;
}