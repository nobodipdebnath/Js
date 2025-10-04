const price = [20000, 16000, 5000, 100000, 12000, 15000, 35000];

function lowPrice (numbers){
    let cheap = numbers[0];
    for(const number of numbers){
        if(cheap > number){
            cheap = number;
        }
    }
    return cheap;
}
const result = lowPrice(price);
console.log('Lop Price is :', result);