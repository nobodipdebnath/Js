const person =['rakib', 'sakib', 'mehedi', 'Bijoy', 'partho'];
const sortPerson = person.sort();
console.log(sortPerson);

//short

const numbers = [2,1,45,754,124,64,234,];

/**
 * ascending --> small to larger number
 * descending --> larger to small number
 * 

*/
const number_asc = numbers.sort(function(a,b){
    return a-b
});
console.log(number_asc);