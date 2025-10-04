const mobiles = [
    {name : 'Samsung', price : 200000, camera : '12mp', color : 'Black'},
    {name : 'Vivo', price : 180000, camera : '12mp', color : 'Black'},
    {name : 'Oneplus', price : 30000, camera : '12mp', color : 'Black'},
    {name : 'Oppo', price : 8000, camera : '12mp', color : 'Black'},
    {name : 'Symphony', price : 310000, camera : '12mp', color : 'Black'},
    {name : 'Redmi', price : 7000, camera : '12mp', color : 'Black'}

]

function getCheapestPhone(phones){
    let min = phones[0];
    for (const phone of phones){
        if(phone.price < min.price){
            min = phone;
        }
    }
    return min;
}

const cheap = getCheapestPhone(mobiles);
console.log("Cheapest Phone is : ",cheap);

// function getHighRedPhone(phones){
//     let max = phones[0];
//     for(const phone of phones){
//         if(phone.price > max.price);
//         max = phone;
//     }
//     return max;
// }


function getMaxPhone(phones){
    let max = phones[0];
    for (const phone of phones){
        if(phone.price > max.price){
            max = phone;
        }
    }
    return max;
}

const high = getMaxPhone(mobiles);
console.log("High Red Phone is : ", high);