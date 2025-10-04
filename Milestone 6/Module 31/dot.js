const person = {
    name : 'Kadam Ali',
    job : 'WEb Developer',
    3 : 'Third',
    'address' : 'kocu khet a '
}

const prop = 'job';
console.log(person.job); //Dot Notation
console.log(person['job']); //bracket Notation
console.log(person[prop]);
console.log(person['3']);
console.log(person["address"]);