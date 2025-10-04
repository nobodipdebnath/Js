
//map ==> loops through each element of the array 
const numbers = [123, 34, 53, 64, 23, 34, 54];

function doubleIt(number){
    // console.log('Number now', number);
    return number * 2;
}

const result = numbers.map(doubleIt);

// console.log(result);
const double2 = n => n * 2;
const output = numbers.map(double2);
// console.log(output);

const output2 = numbers.map(n => n * 2);
console.log(output2);


// const doubled = [];
// for (const number of numbers){
//     const double = number * 2;
//     doubled.push(double);
// }
// console.log(doubled);