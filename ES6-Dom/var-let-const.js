// var : no reason to use var
// let : allow it to reassign
// const : do not allow it to reassign

const money = 25;
// money = 50;
const rich = money + 25;
console.log(rich);

let count = 0;
count = count + 10;
console.log(count);

const numbers = [23,44,46,56,67,87];
numbers[1] = 4;
numbers.push(45,67,87,67);
console.log(numbers);

let student ={
    name: 'Nobodip debnth',
    class: 12
}
student = {name: 'Mehedi Hasan'};

console.log(student);

// loop
let sum = 0;
for(let i = 0; i < 10; i++){
    const num = i
    sum = sum + num;
}
console.log(sum);