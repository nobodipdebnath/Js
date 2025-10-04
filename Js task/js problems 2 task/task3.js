function totalBudget(laptop, tablet, mobile){
    const perLaptopPrice = 35000;
    const perTabletPrice = 15000;
    const perMobilePrice = 20000;

    const mobileTotalPrice = mobile * perMobilePrice;
    const laptopTotalPrice = laptop * perLaptopPrice;
    const tabletTotalPrice = tablet * perTabletPrice;

    const total = mobileTotalPrice + laptopTotalPrice + tabletTotalPrice;
    return total;
}

const total = totalBudget(1,1,2);
console.log(total);