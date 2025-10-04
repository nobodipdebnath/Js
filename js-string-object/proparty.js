const parson = {
    name : "Nobodip Debnath",
    age : 19,
    profession : 'Developer',
    salary : 25000,
    married : true, 
    'fav place' : ["Dhaka", "Khulna", "Bogura", "Chottrogoun"]
}
// console.log(parson);

// dot notation
// dot symbol diye object ar property er value access kora
// console.log(parson.name);
const income = parson.salary;
// console.log(income);

// bracket Notation
// third bracket diye access kora
console.log(parson['age']);
const boyos = parson['age'];
console.log(boyos);

// error
// console.log(parson.'fav place');

console.log(parson['fav place']);
const keyName = 'profession';
console.log(parson[keyName]);


