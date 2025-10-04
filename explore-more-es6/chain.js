// data access
const data = [{id: 1, name: 'abul', address: 'Dhaka'}];

// console.log(data[0].address);

const data2 = {
    count: 5000,
    data: [
        {
            id:1,name: 'lenovo laptop', price: 65000
        },
        {
            id: 2, name: 'Mack Book', price: 160000
        }

    ]
}
// console.log(data2.data[1].price);

const user = {
    id: 5001,
    name: 'soriful Raj',
    address: {
        street: {
            first: '54/1 uttor side',
            second: 'poribag ar goli',
            third: 'no idea'
        },
        city: 'Dhaka'
    }
}

const user2 ={
    id:5002,
    name: 'pori bibi ar majer',
    address: {
        city: 'ctg',
        country: 'Bangladesh'
    }
}
console.log(user2.address.street?.second);
console.log(user.address.street?.second);