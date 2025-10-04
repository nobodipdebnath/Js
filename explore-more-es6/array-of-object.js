const products =[
    {id: 1, name: 'lenovo', price: 65000},
    {id: 2, name: 'dell', price: 45000},
    {id: 3, name: 'hp', price: 40000},
    {id: 4, name: 'Mack Book', price: 150000},
]

// map
const mane = products.map(product => product.name);
// console.log(mane);

const prices = products.map(p => p.price);
// console.log(prices);


// forEach
products.forEach(p => console.log(p.id));

const expensive = products.filter(p => p.price > 50000);
// console.log(expensive);

const affordable = products.find(p => p.price < 50000);
// console.log(affordable);

const total = products.reduce((a, c) => a + c.price, 0);
console.log(total);