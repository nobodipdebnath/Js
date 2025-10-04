function arrayAvg(numbers){
    let add = 0;
    for(const number of numbers){
        add = add + number;
    }
    const avg = add / numbers.length;
    return avg;
}
const result = arrayAvg([32, 43, 54, 64, 43, 123]);
console.log(result);