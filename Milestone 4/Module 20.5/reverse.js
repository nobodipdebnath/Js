//              [8, 7, 6, 5, 4, 3, 2, 1]
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// console.log(numbers);
// const reverse = numbers.reverse();

// console.log(numbers);

const revNumber = [];

for (const num of numbers){
    // console.log(num);
    revNumber.unshift(num); // unshift add the number at last

}
// console.log(revNumber);
const rev_number = [];
for (let i = 0; i < numbers.length; i++){
    const num = numbers[i];
    rev_number.unshift(num);
}
console.log(rev_number);

//rev

const rev_num =[];
for (let i = numbers.length - 1; i >= 0; i--){
    const num = numbers[i];
    console.log(num);
    rev_num.push(num);
}
console.log(rev_num);