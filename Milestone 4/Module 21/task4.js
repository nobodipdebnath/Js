function count_zero(binaryString) {
    let count = 0;
    for (let i = 0; i < binaryString.length; i++) {
        if (binaryString[i] === '0') {
            count++;
        }
    }
    return count;
}
// let binaryString = "1010101001";
// let result = count_zero(binaryString);
// console.log(result);  // Output: 5

function binaryString(number){
    let count = 0;
    for(const char of number){
        if(char === '0'){
            count = count + 1;
        }
    }
    return count;
}
const result = binaryString('101010101010');
console.log(result);