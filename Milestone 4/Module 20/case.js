const school = 'Kadam Rosul Hat School and Collage';
console.log(school.toLowerCase());
console.log(school.toUpperCase());
console.log(school);

// uppercase --> ABC
//lowercase -->abc

const subject = 'Chemistry';
const book = 'chemistry';
if(subject.toLowerCase() ===  book.toLowerCase()){
    console.log('I am reading book');
} else{
    console.log('Hudai Time loss');
}

const drink = 'water';
const liquid = ' water';

if(drink.trim() === liquid.trim()){
    console.log('I drink this .');
} else{
    console.log('I don`t drink this .');
}