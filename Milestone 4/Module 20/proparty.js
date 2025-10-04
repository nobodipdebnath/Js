const person = {
    name: 'Nobodip Debnath',
    age : 24,
    profession : 'Developer',
    salary : 2500,
    married : true,
    fevPlace : ['sundarban', 'bandarban','rajsahi'],

}
console.log(person.profession)
const income = person.salary;

// dot notation
// console.log(income);

//bracket notation

console.log(person['name']);

const boyos = person['age'];
console.log(boyos);
console.log(person.fevPlace);
const keyName = 'Profession';
console.log(person[keyName]);

