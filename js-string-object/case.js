const school = "thakurgaun Polytacnic Institute";
console.log(school)
console.log(school.toLowerCase());
console.log(school.toUpperCase());

// uppercase :  ABCDEFG

// lowercase :abcdefgh

const subject = "Chemistry";

const book = "chemistry";

if(subject.toLowerCase() === book.toLowerCase()){
    console.log("I read book");
}
else{
    console.log("Don't read Book");
}




const drink = " water";
const liquid = "water ";
if(drink.trim() === liquid.trim()){
    console.log("Drink Water");
}
else{
    console.log("Drink jus");
}