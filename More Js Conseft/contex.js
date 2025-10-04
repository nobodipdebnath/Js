let a = 5;  //Global Variable

function add(num1, num2){
    const result = num1 + num2 + a; //Local variable
    return result;
}

const sum = add(5, 4);
console.log(sum);