

/***

Subtask-1:

Display sum of all the odd numbers from 81 to 131.

 */
/***

Subtask-2:

Display sum of all the even numbers from 206 to 311.

 */

/*programming hero*/
console.log("Task 1 : ");
let num = 81;
let sum = 0;
while(num <= 131){
    if(num % 2 === 1){
        console.log(num);
    }
    num = num + 1;
    sum = sum + num;
}
console.log("Summation is : ",sum);


console.log("Task 2 : ");
let i = 206;
let sum1 = 0;
while(i <= 311){
    if(i % 2 === 0){
        console.log(i);
    }
    i = i + 1;
    sum1 = sum1 + i;
    // console.log(sum1);
}
console.log("summation is : ", sum1);
