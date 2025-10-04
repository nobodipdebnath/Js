const products = [
    {name: 'shampoo', price : 300},
    {name: 'pest', price : 90},
    {name: 'Brush', price : 40},
    {name: 'bra', price : 250},
    {name: 'pant', price : 450},
]

function getTotalPrice (numbers){
    let sum = 0;
    for(const number of numbers){
        sum = sum + number.price;
    }
    return sum;
}
const totalPrice = getTotalPrice(products);
console.log('Total Price is : ', totalPrice)