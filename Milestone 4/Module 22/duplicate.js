/**
 * array has some copy element
*/


const friends =['Abul', 'Babul', 'Cabul', 'dabul', 'Abul', 'Kabul'];
const numbers =[12, 23, 45, 12, 56, 75, 23];

function noDuplicate(array){
    let newArray =[];
    for(const friend of friends){
        if(newArray.includes(friend) === false){
            newArray.push(friend);
        }
    }
    return newArray;
}
const uniqueArray = noDuplicate(friends);
console.log(uniqueArray);
