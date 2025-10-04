// derectly set the option 
// <button onclick="console.log(65)">Another Button</button>


// option 2 make onclick function on the html element
//     <button onclick="makeRed()">make red</button>
function makeRed(){
    document.body.style.backgroundColor = 'red';
}
// option 3
//     <button id="make-blue">make blue</button>
const makeBlueButton = document.getElementById('make-blue');
makeBlueButton.onclick = makeBlue;

function makeBlue(){
    document.body.style.backgroundColor ='blue';
}
// option 3 another
// <button id="make-purple">make purple</button>
const purpleButton = document.getElementById('make-purple');
purpleButton.onclick = function makePurple(){
    document.body.style.backgroundColor = 'purple';
}

// option 4 

const pinkButton = document.getElementById('make-pink');
pinkButton.addEventListener('click',makePink);

function makePink (){
    document.body.style.backgroundColor = 'pink';
}

// option 4 another
const makeGreenButton = document.getElementById('make-green');
makeGreenButton.addEventListener('click',function makeGreen(){
    document.body.style.backgroundColor = 'green';
})

// option 4 final fot web dev

// document.getElementById('make-goldenrod').addEventListener('click',function(){
//     document.body.style.backgroundColor= 'goldenrod';
// }) 
document.getElementById('make-goldenrod').addEventListener('click', function(){
    document.body.style.backgroundColor = 'green';
})