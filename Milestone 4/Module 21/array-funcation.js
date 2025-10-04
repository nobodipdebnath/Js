/**
 * write a function to give me the sum of all number in an array
 * step1 ==> declare a function
 * step2 ==> call check whether the function is call properly
 * 
*/

function sumOfArray(numbers){
    let sum = 0;
    for(const number of numbers){
        sum = sum + number;
    }
    return sum;
}
const sum = sumOfArray([34, 43, 53, 64, 65, 23, 64]);
console.log('Sum of number is : ',sum);