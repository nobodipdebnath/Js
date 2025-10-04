const heights2 = [167,20, 190, 120, 165, 137];

function lowestNumber (numbers){
    let low = 167;
    for(const number of numbers){
        if(low > number){
            low = number;
        }
    }
    return low;
}

const result = lowestNumber(heights2);
console.log(result);