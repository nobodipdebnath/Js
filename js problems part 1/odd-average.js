
/**
* function takes an array as parameter
* give me the average of the odd number is the array
*/

/**
 * 1. put odd number is an array
 */ 

function oddAverage(numbers){
    const odds = [];
    for(const number of numbers){
        if(number % 2 === 1){
            // console.log(number);
            odds.push(number);

        }
    }
    // odd is the array that contains only the odd numbers
    // console.log(odds);
    let sum = 0;
    for(const number of odds){
        sum = sum + number;
    }
    const count = odds.length;
    console.log(sum);
    const avg = sum / count;
    return avg;
}

const numbers = [42, 4, 5, 7, 55, 60, 57, 67];
const avg = oddAverage(numbers);
console.log("average or the odd number is : ", avg);