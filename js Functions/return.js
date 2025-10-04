function tenTimes (number){
    const result = number * 10;
    return result;
}

function cutHalf (number){
    const hulf = number / 2;
    return hulf;
}

tenTimes(5);
const output = tenTimes(5);
console.log("Output is : ", output);

const bigNumber = tenTimes(99);
console.log("The Big Number is : " ,bigNumber);

const smallNumber = cutHalf(50);
console.log("The small number is : ",smallNumber);