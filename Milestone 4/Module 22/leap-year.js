/**
 * Simple Logic
 * This is true is some time 
 * 
 * 
*/


function leapYear(year){
    if(year % 4 === 0){
        return 'This year is Leap Year';
    }
    return 'This Year is not Leap Year';
}
// const result = leapYear(2010);
// console.log(result);

function isLeapYear(year){
    if(year % 100 !== 0 && year % 4 === 0){
        return true;
    } 
    else if(year % 100 ===0 && year % 400 === 0){
        return true;
    }
    return false;
}

const result1 = isLeapYear(2400);
console.log(result1);