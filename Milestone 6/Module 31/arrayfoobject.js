const products =[
    {id : 1, name : 'Lenovo', price : 65000},
    {id : 2, name : 'Hp', price : 71000},
    {id : 3, name : 'Dell', price : 45000},
    {id : 4, name : 'Apple', price : 165000},
]

//map
const names = products.map(product => product.name);
// console.log(names);

//for each
products.forEach(p => console.log(p.id));

//filter
const expensive = products.filter(p => p.price < 50000);
// console.log(expensive);

//find
const affordable = products.find(p => p.price < 50000);
// console.log(affordable);

//reduce
const total = products.reduce((prev, current) => prev + current.price, 0);
console.log(total);