const numbers = [45, 65, 23, 98, 19];
// for( let i = 0; i <numbers.length;i++){
//     const number = numbers[i];
//     console.log(number);
// }

// for(const number of numbers){
//     console.log(number);
// }


const products = [
    {id : 1, name : 'walton Phone', price : 19000},
    {id : 2, name : 'Nothing Phone', price : 12000},
    {id : 3, name : 'I Phone', price : 109000},
    {id : 4, name : 'Vivo', price : 190000},
    {id : 5, name : 'Samsung phone', price : 18000},
    {id : 6, name : 'Symphony', price : 17500},
    {id : 7, name : 'Motorola', price : 16000},
    {id : 8, name : 'One Plus', price : 14200},
];

// for (const product of products){
//     console.log(product);
// }

function matchProducts(products, search){
    const matched = [];
    for(const product of products){
        if(product.name.toLowerCase().includes(search.toLowerCase())){
            matched.push(product);
        }
    }
    return matched;
}

const result = matchProducts(products, 'Phone');
console.log(result);