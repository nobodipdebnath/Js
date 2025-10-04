const glass ={ 
    name : 'glass', 
    color: 'golden',
    price: 12,
    isCleaned : true,
};

console.log(glass);
//all property name 
const keys = Object.keys(glass);
// [ 'name', 'color', 'price', 'isCleaned' ]

// all property value
const values = Object.values(glass);
// [ 'glass', 'golden', 12, true ]

// console.log(keys);
// console.log(values);

const pair = Object.entries(glass);
//two dimantional array 
//  [
//   [ 'name', 'glass' ],
//   [ 'color', 'golden' ],
//   [ 'price', 12 ],
//   [ 'isCleaned', true ]
// ]

// console.log(pair);

// delete glass.isCleaned;

const {isCleaned, ...shortGlass} = glass;
// console.log(shortGlass);

//freeze 
Object.freeze(glass);
glass.sourse = 'bangladesh';
// console.log(glass);\

Object.seal(glass);
