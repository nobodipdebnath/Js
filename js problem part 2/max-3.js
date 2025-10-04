const num1 = 56;
const num2 = 78;
const num3 = 98;
if(num1 > num2 && num1 >num3){
    console.log("num1 is big number");
}
else if(num2 > num1 && num2 > num3){
    console.log("number 2 is big number ");
}
else{
    console.log("number 3 is big number");
}


function maxOfThree(a, b, c){
    if(a >b){
        if(a > c){
            return a;
        } else {
            return c;
        }
    } 
    else if(b > a){
        if(b > c){
            return b;
        }
        else {
            return c;
        }
    }
    else{
        if(c > a){
            return c;
        }
        else{
            return a;
        }
    }
}

const result = maxOfThree(70,10,6);
console.log("Big Number is : ", result);

const max = Math.max(50, 70, 80, 90, 40, 30,20,10);
console.log("Max number Find Using Math.max method : ", max);