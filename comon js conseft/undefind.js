/**
 * 8 way to get undefine
 * 1. variable that is not define
 * 2. function with no return 
 * 3. parameter that is pass will be undefine
 * 4. if return has nothing on the right side will return undefine
 * 5. property that don't exits on an object will give you undefine
 * 6. accessing array element outside of the index range that give you undefine
 * 7. deleting an element inside an array
 * 8. set a value directly to undefine
 */

let first;

function second(a,b){
    console.total = a + b;
}

const result = second();

function third (a, b, c, d){
    const total = a + b + c + d;
    // console.log(a, b, c, d,);
}

third(2, 5);

function noNegative(a, b){
    if(a < 0 || b< 0){
        return
    }
    return a+ b
}
const total = noNegative(2, -5);
// console.log(total);

const fifth ={
    id: 2,
    name: 'institute',
    age: 40
}
// console.log(fifth.id, fifth.price);

const sixth = [4, 78,884,747,894,984];
// you should not use that method
delete sixth[1];

// console.log(sixth[1], sixth[5], sixth[100]);
// console.log(sixth);

// const eight = undefine;

// console.log(eight);

const nine = null;

const data = {
    result: [],
    update: null
}

console.log(typeof undefined);
// console.log(result);
console.log(typeof null);
// console.log(first);