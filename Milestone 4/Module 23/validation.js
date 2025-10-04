function multiply(num1, num2){
    if(typeof num1 !== 'number' || typeof num2 !== 'number'){
        return 'Please provide a number';
    }
    const result = num1 * num2;
    return result;
}
const result = multiply(5, 7);
// console.log(result);

function fullName(first, second){
    if(typeof first !== 'string' || typeof second !== 'string'){
        return 'Please Provide a String';
    }
    const full = first + ' ' + second;
    return full;
}
const full = fullName(5);
// console.log(full);


function getPrice(products){
    if(typeof products !== 'object'){
        return 'Please Provide a Object.';
    }
    const price = products.price;
    return price;
}
// const price = getPrice({name : 'Shampoo', price : 250, color : 'black'});
// const price = getPrice(5);
console.log(price);

function getSecond(numbers){
    if(Array.isArray(numbers) !== false){
        return 'please Provide an array .';
    }
    const second = numbers[0];
    return second;
}
const second = getSecond([1, 45, 67]);
console.log(second);