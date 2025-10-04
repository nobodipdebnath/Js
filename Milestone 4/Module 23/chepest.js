const mobiles = [
    {name : 'Samsung', price : 20000, camera : '40mp', color : 'black'},
    {name : 'Vivo', price : 13000, camera : '40mp', color : 'black'},
    {name : 'Walton', price : 18000, camera : '40mp', color : 'black'},
    {name : 'Iphone', price : 140000, camera : '40mp', color : 'black'},
    {name : 'Symphony', price : 8000, camera : '40mp', color : 'black'},
    {name : 'Motorola', price : 48000, camera : '40mp', color : 'black'},
]

function getCheapestPhone(phones){
    let min = phones[0];
    for(const phone of phones){
        if(phone.price < min.price){
            min = phone;
        }
    }
    return min;
}

const cheap = getCheapestPhone(mobiles);
console.log('Cheapest phone is : ', cheap);