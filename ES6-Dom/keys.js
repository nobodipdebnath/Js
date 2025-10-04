const glass = {
    name: 'glass',
    price: 12,
    color: 'golden',
    isClean: true
};

// console.log(glass);

// all property name
const keys = Object.keys(glass);
// [ 'name', 'price', 'color', 'isClean' ]

// all values name
const values = Object.values(glass);
// [ 'glass', 12, 'golden', true ]

// all property and values name
const pair = Object.entries(glass);
// two dimetional array
// array or array
// [
//     [ 'name', 'glass' ],
//     [ 'price', 12 ],
//     [ 'color', 'golden' ],
//     [ 'isClean', true ]
//   ]

delete glass.isClean;
// console.log(glass);

const {isClean, ...shortGlass} = glass;
// console.log(shortGlass);

// freeze

// Object.freeze(glass);
Object.seal(glass);
glass.source ='Bangladesh';
glass.price = 5000;
delete glass.name;
console.log(glass);

// console.log(pair);
// console.log(values);
// console.log(keys);