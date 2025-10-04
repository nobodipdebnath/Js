
const numbers = [5,6,11,12,98, 5]
const target = 5;
function doubleCount(numbers, target){
    let count = 0;
    for(const number of numbers){
        if(number === target){
            count++;
        }
    }
    return count;
}

const countNumber = doubleCount(numbers, target);
console.log("The number time is : ",countNumber);