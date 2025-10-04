const age = 20;
// normal if else
// if(age >= 18){
//     console.log("you can vote")
// } else{
//     console.log("You are a child")
// }

//simple ternary

// (age > 18) ? console.log("You can vote") : console.log("You are a child")


let price = 500;
const isLeader = false;
if(isLeader == true){
    price = 0;
}
else{
    price = price + 100;
}
// console.log(price);
price = isLeader === true ? 0 : price + 100;


// optional ternary

if (isLeader === true){
    if(price > 1000){
        price = price / 2;
    }
    else{
        price = 0;
    }
}
else{
    price = price + 1000;
}

// ternary part
price = isLeader === true ? 0 : price + 1000;