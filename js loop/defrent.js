// odd numbers

for( let i = 0; i < 30; i++){
    if(i%2 === 1){
        console.log(i);
    }
}

// other way

for(let i = 0; i < 20; i++){
    if(i % 2 !== 0){
        console.log(i);
    }
}

//other way
 for(let i = 1; i < 20; i +=2){
    console.log(i);
 }

// giv me the list numbers between 1 to 30 divisible by 5

for( let i = 1; i < 30; i++){
    if(1 % 5 === 0){
        console.log(i);
    }
}

// other way
for(let i = 1; i < 30; i++){
    if(i % 3 ===0 || i % 5 === 0){
        console.log(i);
    }
}


// division by 3 and 5
for(let i = 1; i < 30; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console,log(i);
    }
}

// give me the sum of number form 1 to 30 thar are divisible by 3

let total = 0;
for (let i = 1; i <= 20; i++){
    if(i % 3 === 0){
        console.log(i);
        total = total + i;
        console.log("Total number is : ",total);
    }
}