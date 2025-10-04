/**
 * chair  --> 3cft
 * table --> 10cft
 * bed --> 50cft
*/ 


function woodQuantity(chair, table, bed){
    const perChairWood = 3;
    const perTableWood = 10;
    const perBedWood = 50;

    const chairTotalWood = chair * perChairWood;
    const tableTotalWood = table *perTableWood;
    const bedTotalWood = bed * perBedWood;

    const totalWood = chairTotalWood + tableTotalWood + bedTotalWood;

    return totalWood;
}

const wood = woodQuantity(1, 1, 1);

// console.log("Wood need : ", wood);


// shirt price --> 500
// pant price -->300
// shoe price -->800


function shopping(shirt, pant, shoe){
    const pantPrice = 300;
    const shirtPrice = 500;
    const shoePrice = 800;


    const totalPantPrice = pant * pantPrice;
    const totalShirtPrice = shirt * shirtPrice;
    const totalShoePrice = shoe * shoePrice;

    const totalPrice = totalPantPrice + totalShirtPrice + totalShoePrice;

    return totalPrice;
}

const price = shopping(3, 4, 7);
// console.log("Total Price is : ", price);



function market(alu, dal, moric, potol, peyaj){
    const aluPrice = 50;
    const dalPrice = 100;
    const moricPrice = 400;
    const potolPrice = 30;
    const peyajPrice = 110;

    const totalAluPrice = alu * aluPrice;
    const totalDalPrice = dal * dalPrice;
    const totalMoricPrice = moric * moricPrice;
    const totalPotolPrice = potol * potolPrice;
    const totalPeyajPrice = peyaj * peyajPrice;

    const totalPrice = totalAluPrice + totalDalPrice + totalMoricPrice + totalPotolPrice + totalPeyajPrice;

    return totalPrice;
}

const total = market(1, 2, 3, 4, 5);
console.log("Total Price is : ", total);