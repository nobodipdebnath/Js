/**
 * for a given string tell me weather is has even number of char of not
 * 
*/

function evenSizeString(str){
    console.log(str);
    const size = str.length;
    console.log(str, size);

    if(size % 2 === 0){
        console.log('even size');
        return true;
    } else{
        console.log('odd size');
        return false;
    }
}

// evenSizeString('Dhaka');

function doubleOrTriple(number, doDouble){
    if(doDouble){
        const result = number * 2;
        return result;
    } else{
        const result = number * 3;
        return result;
    }
}
// console.log(doubleOrTriple(10, false));
// console.log(doubleOrTriple(10, true));


function numberOfElement(numbers){
    const len = numbers.length;
    return len;
}

// console.log(numberOfElement([1, 2, 4, 5, 7, 9, 0, 10]))

function getAge(person){
    const age = person.age;
    return age;
}