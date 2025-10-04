const height = [65, 66, 68, 72, 78, 60, 65, 71];
function getMax(numbers){
    let max = numbers[0];
    for(const num of numbers){
        if(num > max){
            max = num;
        }
    }
    return max;
}

const max = getMax (height);
// console.log("Max value is : ", max);

// min number

const width = [10,20, 30, 9, 7, 1, 80, 89, 78, 76];
function getMin(number){
    let min = number[0];
    for(const num of number){
       if(num < min){
        min = num;
       }
    }
    return min;
}

const min = getMin(width);
console.log("Min Number is : ",min);

