const age = 42;
const price = 500;
if(age <= 12){
    console.log("you can eat for free");
}
else if(age >= 60){
    // discount 50%
    const discount = price * 50 / 100;
    const payAmount = price - discount;
    console.log(payAmount);
}
else if(age >= 50){
    // discount 25%
    const discount = price * 25 / 100;
    const payAmount = price - discount;
    console.log(payAmount);
}
else if(age >= 40){
    // discount 10%
    const discount = price * 10 / 100;
    const payAmount = price - discount;
    console.log(payAmount)
}
else{
    console.log(price);
}