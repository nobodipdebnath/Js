function shoppingPrice(shirt, pent, sho){
    const shirtPrice = 250;
    const pentPrice = 300;
    const shoPrice = 800;

    const perShirtPrice = shirtPrice * shirt;
    const perPentPrice = pentPrice * pent;
    const perShoPrice = shoPrice * sho;

    const totalPrice = perPentPrice + perShirtPrice + perShoPrice;

    return totalPrice;
}

const result = shoppingPrice(2, 1, 1);
console.log("Total Price is : ", result);


function marketPrice (alu, ole, egg, carat){

    const perKgAlu = 30;
    const perKgOle = 220;
    const perEggPrice = 12;
    const perKgCarat = 40;

    const aluPrice = perKgAlu * alu;
    const olePrice = perKgOle * ole;
    const caratPrice = perKgCarat * carat;
    const eggPrice = perEggPrice * egg;

    const totalPrice = aluPrice + olePrice + caratPrice + eggPrice;
    return totalPrice;
}
const total = marketPrice(4, 6, 4, 2);
console.log('Total Market price is : ', total);