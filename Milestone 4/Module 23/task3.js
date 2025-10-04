function getTotal(laptop, tablet, mobile){
    const perLaptopPrice = 32500;
    const perTabletPrice = 15000;
    const PerMobilePrice = 20000;

    const mobilePrice = PerMobilePrice * mobile;
    const laptopPrice = perLaptopPrice * laptop;
    const tabletPrice = perTabletPrice * tablet;

    const totalPrice = mobilePrice + laptopPrice + tabletPrice;

    return totalPrice;
}

const result = getTotal(1, 1, 1);
console.log('Total price is :', result);