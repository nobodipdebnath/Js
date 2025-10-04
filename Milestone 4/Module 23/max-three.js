function maxThree(num1, num2, num3){
    if(num1 > num2 && num1 > num3){
        return num1;
    }
    else if(num2 > num1 && num2 >  num3){
        return num2;
    }
    else{
        return num3;
    }
}
const result = maxThree(10, 9, 8);
console.log(result);


const max = Math.max();
console.log('Max number find using Math.max() method');