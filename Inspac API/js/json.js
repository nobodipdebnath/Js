const user ={id: 1, name: 'Gorib uddin', job: 'actor'};
//java script object Notation (JSON)
const stringify = JSON.stringify(user)
// console.log(user);
// console.log(stringify);
/**
 { id: 1, name: 'Gorib uddin', job: 'actor' }
 {"id":1,"name":"Gorib uddin","job":"actor"}
*/
const shop = {
    owner: 'Nobodip',
    address: {
        street: 'thakurgoun bangobondu sorok',
        city: 'Thakurgoun',
        country: 'Bangladesh'
    },
    product: ['Laptop', 'Mic', 'Monitor', 'Keyboard'],
    revenue: 45000,
    isOpen: true,
    isNew: false
};
console.log(shop);
const shopJson = JSON.stringify(shop);
console.log(shopJson);
const shopObject = JSON.parse(shopJson);
console.log(shopObject);