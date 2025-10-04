const actor ={
    name: 'Ananta',
    age: 30,
    phone: '01312203474',
    money: 4326873845683
}
// if right side is an object left side of destructuring will be object as well

// use property name as a variable that contains thr property value
const {phone, age: boyos} = actor
// const phone = actor.phone;
// const name = actor.name;
// const age = actor.age;

console.log(phone);
// console.log(age);
console.log(boyos);

// array destructuring

const numbers = [45, 90];
const [a, b] = numbers;
const [x, y] = [12, 66];

// advance setting for destructure
function doubleThem (a, b){
    return [a*2, b*2];
}

const [first, second] = doubleThem(6, 9);

console.log(first, second);