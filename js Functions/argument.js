function doubleIt(number){
    const doubled = number * 2;
    console.log(number , doubled);
}
console.log("I will call the function");
doubleIt(15);
console.log("--------------------------");
doubleIt(40);
console.log("---------------------");
doubleIt(100);


// def function

function difference (num1, num2){
    const diff = (num1 - num2);
    console.log(num1, num2, "difference is : ",diff);
}
const fatherAge = 45;
const myAge = 19;

difference(fatherAge, myAge);