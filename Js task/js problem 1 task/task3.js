

function findVowels (str){
    const vowels = "aeiouAEIOU";
    let count = 0;
    for(const char of str){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
}

const vowelsFind = findVowels("a");
console.log("Count Vowel is : ",vowelsFind);