function minNumber (numbers){
    let min = numbers[0];
    for (const number of numbers){
        if(number < min){
            min = number;
        }
    }
    return min;
}
const weight = [30, 23, 14, 45, 67, 45, 785, 86];
const result = minNumber(weight)
console.log('Min Number is : ', result);
