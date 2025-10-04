const numbers = [1, 4, 6, 7, 8];

// for(let i = 0;i < numbers.length;i++){};
// while{};
for(const number of numbers){
    // console.log(number);
};

const nobab = 'Nobodip Debnath';
for (const char of nobab){
    // console.log(char);
}

const glass ={ 
    name : 'glass', 
    color: 'golden',
    price: 12,
    isCleaned : true,
};

for (const key in glass){
    // console.log(key);
};

for (const key in glass){
    const value = glass[key];
    // console.log(key, value);
}

//optional

const keys = Object.keys(glass);

for(const key of keys){
    const value = glass[key];
    console.log(key, value);
}