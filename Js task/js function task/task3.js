function makeAvg(numbers) {
    let sum = 0;
    let num = [];
    for(const number of numbers){
        sum = sum + number;
        num.push(number);
        const avg = sum / numbers.length;
        return avg;
    }
}

const result = makeAvg([90, 6, 7, 8, 9, 10, 4, 3, 2, 1]);
console.log(result);