const heights = [65, 66, 68, 72, 80, 60, 65, 66];

function maxNumber(numbers){
    let max = numbers[0];
    for(const number of numbers){
        if(number > max){
            max = number;
        }      
    }
    return max;
}

const result = maxNumber(heights);
console.log('Max value is :', result)
