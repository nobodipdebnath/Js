function add(num1, num2){
    return num1 + num2;
}

function sub(num1, num2){
    return num1 - num2;
}

function mul(num1, num2){
    return num1 * num2;
}

function div(num1, num2){
    return num1 / num2
}

function calculator(a, b, operation){
    if(operation === 'add'){
        const result = add(a,b);
        return result;
    }
    else if(operation === 'sub'){
        const result = sub(a,b);
        return result;
    }
    else if(operation === 'mul'){
        const result = mul(a,b);
        return result;
    }
    else if(operation === 'div'){
        const result = div(a,b);
        return result;
    }
    else{
        return "Operation is Not allowed";
    }
}

const result = calculator(7,8,'add');
console.log(" The result is : ",result);

