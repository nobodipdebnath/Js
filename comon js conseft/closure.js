function kitchen(){
    let roast = 0;
    return function(){
        roast++;
        return roast;
    }
}

const first = kitchen();
console.log(first());
console.log(first());
console.log(first());
console.log(first());

