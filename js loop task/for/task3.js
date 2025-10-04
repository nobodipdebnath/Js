

/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */

/*programming hero*/


let sum = 0;
for(let i = 91; i <= 129; i = i + 2){
    if(i % 2 === 1){
        console.log(i);
        sum = sum + i;
    }
}
console.log("Sum of 91 to 129 all odd number : ",sum);

console.log("Task 2 :");

let sum1 = 0;
for(let j = 51; j <= 85; j += 1){
    if(j % 2 === 0){
        sum1 = sum1 + j;
    }
}
console.log("Even Number Summation is : ",sum1);