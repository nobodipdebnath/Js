function greetings (greetingsHandler, name){
    greetingsHandler(name); 
}

// const name = 'Halim Mama';
// const number = [45, 46, 47, 48];
// const laptop = {
//     brand: 'hp',
//     price: 70000,
//     model: '12 gen core i 5'
// }

function greetingsHandler(name){
    console.log('Good Morning', name)
}

function greetEvening(name){
    console.log('Good Evening', name);
}

function greetNight(name){
    console.log('Good Night', name);
}
greetings(greetingsHandler, 'Tom')
greetings(greetingsHandler, 'Nobodip debnath')
greetings(greetingsHandler, 'Lipi Roy')

greetings(greetEvening, 'Bristy');

greetings(greetNight, 'Rashel')

function submitAHandler(){
    console.log('submit button is clicked');
}

document.getElementById('btn-submit').addEventListener('click',submitAHandler);