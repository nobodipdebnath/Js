function sum(a, b, c){
    // array like object return
    const args = [...arguments];
    // console.log(args);
    const result = a + b + c;
    return result
}

const total = sum(45, 45, 32, 64, 76, 87);
console.log(total);

console.log(sum.length)