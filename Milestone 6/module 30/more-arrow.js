const difference = (x, y) => x - y;
const multiply = (first, second, third) => first * second * third;
const getAge = (person) => person.age;

// single or one parameter
const student = {
    name : 'Jhon',
    age : 45,
}
console.log(getAge(student));
console.log(difference (5, 1));

const getThird = numbers => numbers[2];
const third = getThird([4, 6, 7, 8, 9]);
console.log(third);

const doubleIt = num => num * num;

//no parameter
const getIp = () => Math.PI;

console.log(getIp());

//;large arrow function .if you want to get anything return keyword use

const doMath = (x, y, z) => {
    const sum = x + y + z;
    const multiply = x * y * z;
    const result = sum + multiply;
    return result
}