const parson = {
    name : "Nobodip Debnath",
    age : 19,
    profession : 'Developer',
    salary : 25000,
    married : true, 
    'fav place' : ["Dhaka", "Khulna", "Bogura", "Chottrogoun"]
}

parson.salary = 30000;
parson['age'] = 21;
parson['fav place'] = ['muldips', 'dubai', 'rush']


const porpName = 'profession';
parson[porpName] = "CSE";
console.log(parson);

console.log(parson);

