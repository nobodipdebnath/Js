function oddAvg(numbers){
    let sum = 0;
    let oddArray = [];
    for (const number of numbers){
        if(number % 2 === 1){
            oddArray.push(number);
            sum = sum + number;
        }
    }
    const avg = sum / oddArray.length;
    return avg;
}
const result = oddAvg([2, 4, 6, 6, 3, 7, 8, 3, 9]);
console.log(result);