const actor = {
    name : 'Nobodip Debnath',
    age : 21,
    phone : '01312203474',
    money : '871628763216 $USD',
    car : {
        name : 'Toyota Supra MK 4',
        model : 2024,
        price : '8973247923 $USD'
    }
};

//if right side is an object left side of destructuring will be a object

//use property name as a variable that contains the property value
const{phone} = actor;
const {age} = actor;
const {car} = actor;
// const phone = actor.phone;
// const name = actor.name;
// const age = actor.age;

console.log(phone);
// console.log(name);
console.log(age);
console.log(car);

//array destructuring

const numbers = [34, 54];
const [first, second] = numbers;
const [x, y] = [12, 66];

//
function doDoubleThem (a, b){
    return [a*2, b*2];
}

const [one, two] = doDoubleThem(6, 9);
console.log(one, two);