/**
 * Objective : write a function to give me the sum of the number in an array
 * step 1 : declare a function
 * step 2 : call check whether the function is call properly
 * step 3 : set the parameter (s)
 * step 4 : pas the parameter(s), check whether parameter is passed proper format
 * step 5 : do the function tasks (step by step)
 */

function sumOfNumbers(numbers){
    let sum = 0;
    for (const number of numbers){
        console.log(number);
        sum = sum + number;
    }
    return sum;
}

const nums = [50 , 60, 70, 80];
const sum = sumOfNumbers( nums);
console.log("som of number is : ", sum);


