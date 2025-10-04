/*
display odd number from 55 to 85 and skip the numbers divisible by 5.
*/
for(let i = 55; i <= 85; i++){
    if(i % 2 ===0 || i % 5 === 0){
        continue;
    }
    console.log(i);
}

// using while loop
let num = 55;
while(num <= 85){
    if(num % 2 === 0 || num % 5 === 0){
        num = num + 1;
        continue;
    }
    console.log(num);
    num = num + 1;
}