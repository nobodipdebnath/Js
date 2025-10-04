// 12 inch --> 1 fet

function inchToFeet(inch){
    const feet = inch / 12;
    return feet;
}


function inchToFeet(inch){
    const feetFraction = inch / 12;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12;
    const result = feetNumber + ' Feet ' + inchRemaining + ' Inch ';
    return result;

}

// const result = inchToFeet(75);
// console.log(result);

function mileToKm(mile){
    const kilo = mile * 1.60934;
    return kilo;
}
// const result = mileToKm(4);
// console.log(result);

function kmToMile(km){
    const mile = km * 0.621371;
    return mile;
}
const result = kmToMile(19);
console.log(result);