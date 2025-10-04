/**
 * 1. for loop
 * 2. while loop
 * 3. do while --> ignore
 * 4. for of --> array loop korer jonno
 * 5. for in -->object loop korer jonno
 * */ 

const friends = ['Elon', 'Bill', 'Mark', 'waren'];
for(const friend of friends){
    // console.log(friend);
}
for (let i = 0; i < friends.length; i++){
    // console.log(i);
    console.log(friends[i]);

}

const number = [5, 45, 56, 67, 58, 58, 34, 35, 67, 87];
for(let i = 0; i < number.length; i++){
    console.log(number[i]);
}

let i = 0;
while(i < friends.length){
    console.log(friends[i]);
    i++;
}

let n = 0;
while(n < number.length){
    console.log(number[n]);
    n++;
}