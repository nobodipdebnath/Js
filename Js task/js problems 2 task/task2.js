const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function smallName (names){
    let small = '';
    for(const name of names){
        if(small.length < name.length){
            small = name;
        }
    }
    return small;
}

const result = smallName(heights2);
console.log(result);