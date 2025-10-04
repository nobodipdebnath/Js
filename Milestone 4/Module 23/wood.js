/**
 * chair --> 3 cft
 * table --> 10 cft
 * bed --> 50 cft
*/
function woodCalculator(chair , table, bed){
    const perChairWood = 3;
    const perTableWood = 10;
    const perBedWood = 50;

    const allChairWood = chair * perChairWood;
    const allTableWood = table * perTableWood;
    const allBedWood = bed * perBedWood;

    const result = allBedWood + allChairWood + allTableWood;
    return result;
}
const result = woodCalculator(5, 3, 1);
console.log("Total Wood :", result);