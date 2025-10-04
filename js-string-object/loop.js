const mobile = {
    brand : 'apple',
    price: 1500000,
    color : 'black',
    camera : '12mp',
    iaNew :true
}

// for of : ues in array
// for in : use in object
for(const prop in mobile){
    console.log(prop);
    console.log(mobile[prop]);
}


const keys = Object.keys(mobile);
console.log(keys);

for(const key of keys){
    console.log(key, ':', mobile[key]);
}