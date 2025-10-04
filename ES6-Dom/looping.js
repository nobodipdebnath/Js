const numbers = [1, 4, 5, ,7 ,8];
// for(let i = 0; i <= 10; i++){

// }

// while

for(const num of numbers){
    // console.log(num);
}

const nobab = 'Nobodip Debnath';

for(const char of nobab){
    // console.log(char);
}

const glass = {
    name: 'glass',
    price: 12,
    color: 'golden',
    isClean: true
};
// for(const key of glass){
//     // console.log(glass);
// }


// for(const key in glass){
//     const value = glass[key];
//     console.log(key);
// }

// optional

const keys = Object.keys(glass);

console.log(keys);

for(const key of keys){
    const value = glass[key];
    console.log(key, value);
}

