const disha = 56;
const salman = 75;

if(disha > salman){
    console.log('Disha will get straverry');
}
else{
    console.log('salman will eat ');
}

function getMex(num1, num2){
    if(num1 > num2){
        return num1;
    }
    else{
        return num2;
    }
}
const result = getMex(disha, salman);
console.log('Max is :', result);