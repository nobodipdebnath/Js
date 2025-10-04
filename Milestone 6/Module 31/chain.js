//data access
const data = [{id : 1, name : '237472', address : 'Thakurgoun'}];

// console.log(data[0].address);

const products ={
    count : 5000,
    data: [
        {id: 1, name: 'Hp Laptop', price: 71000},
        {id: 2, name: 'Mac Book', price: 165000},
    ]
};
//second product price
// console.log(products.data[1].price);

const user ={
    id : 5001,
    name : 'Soriful Raj',
    address : {
        street : {
            first : '54/1 south side',
            second : 'North side',
            third : 'East side',
        },
        city : 'Dhaka',
    }
};

// console.log(user.address.street.second);

const user2 = {
    id : 5002,
    name : '',
    address : {
        city : 'Bagerhat',
        country : 'Bangladesh',
    }
}
console.log(user.address.street?.second)
console.log(user2.address.street?.second)