//function declaration

function add(a, b){
    return a + b;
}
// function add(a, b){
//     const result = a + b;
//     return result;
// }

//function expression

const add2 = function(a, b){
    return a + b;
}


//arrow function 

const add3 = (a , b) =>  a + b;


const add4 = (a, b, c = 0) => a + b + c;

const mult = (num1, num2) => num1 * num2;
console.log(mult(5, 6));
const sum = add4(10, 95, 10);
console.log(sum);