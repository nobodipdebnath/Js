//option : 01


// option : 02
function makeRed(){
    document.body.style.backgroundColor = 'red';
}

const makeGreen = document.getElementById('make-green');
makeGreen.onclick = 'makeGreenButton'

function makeGreenButton(){
    document.body.style.backgroundColor = 'green';
}


document.getElementById('make-blue').addEventListener('click', function(event){
    event.preventDefault();
    document.body.style.backgroundColor = 'blue';
})