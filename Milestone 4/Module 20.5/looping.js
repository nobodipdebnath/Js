/**
 * Looping technique
 * 1. for loop
 * 2. while loop
 * 3. do while loop --> ignore
 * 4. for of --> array loop
 * 5. for in --> object loop
*/

const friends =['Elon', 'Bill', 'Mark', 'waren'];
for(const friend of friends){
    // console.log(friend);
}

for(let i = 0; i < friends.length; i++){
    // console.log(i);
    // console.log(friends[i]);
}

const numbers =[3,45,67,32,54,64,23,665,234,74,23,44];
for ( let i = 0; i <numbers.length; i++){
    // console.log(numbers[i]);
}

let i = 0;
while (i < friends.length){
    console.log(friends[i]);
    i++;
}

let n = 0;
while(n < numbers.length){
    console.log(numbers[n]);
    n++;
}