const phones = [
    { model: "PhoneA", brand: "Iphone", price: 95000 },
    { model: "PhoneB", brand: "Samsung", price: 40000 },
    { model: "PhoneC", brand: "Oppo", price: 26000 },
    { model: "PhoneD", brand: "Nokia", price: 35000 },
    { model: "PhoneE", brand: "Iphone", price: 105000 },
    { model: "PhoneF", brand: "HTC", price: 48000 },
];

function avgPrice (mobiles){
    let sum = 0;
    for(const mobile of mobiles){
        sum = sum + mobile.price;
    }
    const averagePrice = sum / mobiles.length;
    return Math.round(averagePrice);
}

const result = avgPrice(phones);
console.log('Average Price phone is : ', result);