function returnEven (numbers){
    let evenNumber = [];
    for(const number of numbers){
        if(number % 2 === 0){
            evenNumber.push(number);
        }      
    }
    return evenNumber;
}
const even = returnEven([2, 43, 23, 54, 75, 76, 34, 21]);
// console.log('Even number is array : ', even);

function sumOfEvenNumbers(numbers){
    let sum = 0;
    for (const number of numbers){
        if(number % 2 === 0){
            sum = sum + number;
        }
    }
    return sum;
}
const result = sumOfEvenNumbers([4, 6, 23, 43, 54, 65, 76]);
console.log(result);