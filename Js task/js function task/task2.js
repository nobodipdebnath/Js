

function oddEven (number){
    if(number % 2 === 0){
        const result = number / 2;
        return result;
    }
    else{
        const result = number * 2;
        return result;
    }
}
const result = oddEven(3);
console.log(result);