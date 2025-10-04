function sum(number){
    if(number % 2 === 0){
        const result = number * 2;
        return result;
    }
    else{
        const result = number / 2;
        return result;
    }
}
const result = sum (4);
console.log(result);