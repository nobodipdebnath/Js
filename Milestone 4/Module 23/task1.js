function getLowestNumber(numbers){
    let lowest = numbers[0];
    for(const number of numbers){
        if(lowest < number){
            lowest = number;
        }
    }
    return lowest;
}

const heights2 = [167, 190, 120, 165, 137];
const result = getLowestNumber(heights2);
console.log('Max number is : ', result);