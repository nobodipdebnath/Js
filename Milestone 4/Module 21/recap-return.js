function add (price1, price2){
    const total = price1 + price2;
    return total;
}

const bill = add(350, 450);
console.log('Total Price is : ', bill);

function add2(price1, price2){
    return price1 + price2;
}

const bill2 = add2(40, 50);
console.log(bill2);

function doMath(num1, num2){
    const sum = num1 + num2;
    const diff = num1 - num2;
    const multiply = num1 * num2;
    const result = multiply / 2;
    return result;
}
const result = doMath(5, 6);
console.log(result);

function isEven (number){
    if(number % 2 === 0){
        return true;
    } else{
        return false;
    }
}

console.log(isEven(5));
console.log(isEven(110));


function isOdd(num){
    if(num % 2 === 1){
        return true;
    }
    return false;
}
console.log(isOdd(10));
console.log(isOdd(7));