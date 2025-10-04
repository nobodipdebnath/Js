/**
 * True
 * 1. true
 * 2. any number pos and neg will be true other then 0
 * 3. any string value is true other then empty string
 * 4. '0' id true value
 * 5. 'false' is truth
 * 6. {}(empty object is truth)
 * 7. [] empty array is truth
 * 
 * false
 * 1. false
 * 2. 0
 * 3. ''(empty string is false)
 * 4. undefine
 * 5. null
 */

let x = {

};
console.log(x);
if(x){
    console.log('value of x is True');
}
else{
    console.log('value of x is False');
}

// optional check false
const y = null;
if(!y){
    console.log('value is false');
}

const z =' ';
if(!!z){
    console.log('value is true');
}