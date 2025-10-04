function multiply(num1, num2){
    if(typeof num1 !== 'number' || typeof num2 !== 'number'){
        return "please provide a number";
    }
    const mult = num1 * num2;
    return mult;
}

const result = multiply(5, 'seven');
// console.log(result);

function fullName (first ,second){
    if(typeof first !== "string"){
        return "please provide a string";
    }
    else if(typeof second !== "string"){
        return "please provide a string"
    }
    const full = first + ' ' + second;
    return full;
}

const full = fullName('Nobodip', 'Debnath');
console.log(full);


function fetPrice (product){
    if(typeof product !== "object"){
        return "please provide a Object"
    }
    const price = product.price;
    return price
}

// const total = fetPrice({name: "Culkanir Molom", price: 70, color: "black"});
const total = fetPrice(5);
// console.log(total);

function getSecond(numbers){
    if(Array.isArray(numbers) === false){
        return "please provide a array"
    }
    const second = numbers[1];
    return second;
}
const second = getSecond([1,4,5]);
console.log(second);