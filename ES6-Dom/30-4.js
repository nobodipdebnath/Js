// function add(a, b){
//     const result = a + b;
//     return result;
// }


// function declaration


function add(a, b){
    return a + b;
}
// function expression

const  add2 = function(a, b){
    return a + b;
}

// arrow function

const add3 = (a, b) => a + b;

const add4 = (num1, num2, num3, num4) => num1 + num2 + num3 + num4;

const multiply = (num1, num2) => num1 * num2

// called all function
console.log(multiply(5,2));
const sum = add4(5, 93, 56, 78);
console.log(sum);