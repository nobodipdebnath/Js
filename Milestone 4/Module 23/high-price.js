const mobiles = [
    {name : 'Samsung', price : 20000, camera : '40mp', color : 'black'},
    {name : 'Vivo', price : 13000, camera : '40mp', color : 'black'},
    {name : 'Walton', price : 18000, camera : '40mp', color : 'black'},
    {name : 'Iphone', price : 140000, camera : '40mp', color : 'black'},
    {name : 'Symphony', price : 8000, camera : '40mp', color : 'black'},
    {name : 'Motorola', price : 48000, camera : '40mp', color : 'black'},
]
 
function getHighPrice(numbers){
    let maxPrice = numbers[0];
    for (const number of numbers){
        if(number.price > maxPrice.price){
            maxPrice = number;
        }
    }
    return maxPrice;
}
const result = getHighPrice(mobiles);
console.log('Max Price : ', result);