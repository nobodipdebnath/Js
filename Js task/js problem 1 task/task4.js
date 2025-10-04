
const line = 'I am learning Programming to become a programmer';
const line2 = line.split(' ');
function findLongWord (str){
    let lean = '';
    for(const char of str){
        if(char.length > lean.length){
            lean = char;
        }
    }
    return lean
}

const result = findLongWord(line2);
console.log(result);
