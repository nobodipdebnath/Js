function findAveragePhonePrice(phones) {
    if (phones.length === 0) {
        return 0; // No phones, no average!
    }

    const totalPrices = phones.reduce((sum, phone) => sum + phone.price, 0);
    const averagePrice = totalPrices / phones.length;

    return averagePrice;
}

// Example usage:
const phones = [
    { model: "PhoneA", brand: "Iphone", price: 95000 },
    { model: "PhoneB", brand: "Samsung", price: 40000 },
    { model: "PhoneC", brand: "Oppo", price: 26000 },
    { model: "PhoneD", brand: "Nokia", price: 35000 },
    { model: "PhoneE", brand: "Iphone", price: 105000 },
    { model: "PhoneF", brand: "HTC", price: 48000 },
];

const average = findAveragePhonePrice(phones);
console.log(`Average phone price: ${average.toFixed(2)}`);
