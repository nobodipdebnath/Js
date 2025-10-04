const products = [
    {name: 'shampoo', price : 300, quantity : 2},
    {name: 'pest', price : 90, quantity : 3},
    {name: 'Brush', price : 40, quantity :5},
    {name: 'bra', price : 250, quantity : 1},
    {name: 'pant', price : 450, quantity : 2},
]

function cartTotal(products){
    let total = 0;
    for (const product of products){
        const thisItemCost = product.price * product.quantity;
        total = total + thisItemCost;
    }
    return total;
}

const shoppingCat = cartTotal(products);
console.log('Total price : ', shoppingCat)