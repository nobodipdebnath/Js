

function getRandom(){
    const min = 10;
    const max = 20;
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    return randomNum;
}

const randomNum = getRandom();
console.log(randomNum);