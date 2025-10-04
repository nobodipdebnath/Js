const numbers = [1, 3, 5, 7, 9];
let newArray = [];
for (const number of numbers){
    if(number % 2 === 1){
        number = number + 1;
        newArray.push(number);
    }
}
console.log(newArray);