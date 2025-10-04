// var : no reason to use var
// let : allow it ro reassign
// const : do not allow it to reassign

const money = 25;
const rich = money + 25;
console.log(rich);

let count = 0;

count = count + 10;
console.log(count);

const numbers = [23, 59, 54, 67];
numbers[1] = 55;
numbers.push(6, 7, 8);
console.log(numbers);

//object

const student = {
    name : 'Trisna Basak',
    class : 12,
}
student.name = 'Nobodip'
console.log(student);

//loop
let sum = 0;
for (let i = 0; i <= 10; i++){
    sum = sum + i;
}
console.log(sum);