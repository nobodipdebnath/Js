const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// numbers.reverse();

// console.log(numbers)


const revNumbers = [];
for(const num of numbers){
    // console.log(num);
    revNumbers.unshift(num);
}
// console.log(revNumbers);


// problem in this loop
const reverse_numbers = [];
for (let i = 0; i < numbers.length; i++){
    const num = numbers[i];
    reverse_numbers.unshift(num);
}


const rev_rev_numbers = [];
for (let i = numbers.length - 1; i >= 0; i--){
    const num = numbers[i];
    console.log(num);
    rev_rev_numbers.push(num);
}
console.log(rev_rev_numbers);