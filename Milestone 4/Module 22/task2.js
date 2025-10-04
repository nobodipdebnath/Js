function findDoubleNumber(numbers){
    const count = [];
    for(const number of numbers){
        if(count.includes(number) === false){
            count.push(number);
            
        }
    }
    return count;
}
const result =  findDoubleNumber([5,6,11,12,98, 5]);
console.log(result);