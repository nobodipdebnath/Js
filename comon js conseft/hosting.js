print5();
for(let i = 0; i < 5; i++){
    console.log(i);
}
// console.log('outside value', i);
print10();
function print5(){
    console.log('inside print5 ',5);
}

var print10 = function(){
    console.log('inside print 10', 10);
}