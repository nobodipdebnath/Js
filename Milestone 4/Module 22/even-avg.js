function evenAvg(numbers){
    let sum = 0;
    let evenArray = [];
    for (const number of numbers){
        if (number % 2 === 0){
            sum = sum + number;
            evenArray.push(number);
        }
    }
    const result = sum / evenArray.length;
    return result;
}
const result = evenAvg([2, 45, 12, 343, 23,243]);
console.log(result);