let num1 = 5;
let num2 = 7;
// primitive type are pass by value
function multiply(a, b){
    a = 27;
    const result = a * b;
    return result;
}

console.log(num1);
const output = multiply(num1, num2);
console.log(output);

// object and array pass by referance
let student1 ={name: 'jalil', partner: 'Bristy'};
let student2 ={name: 'Raj', partner: 'Roy'};

function makeMovie(couple1, couple2){
    couple1.name = 'anonto';
    couple2.partner = 'mim';
}
console.log(student1, student2);
makeMovie(student1, student2);
console.log(student1, student2);