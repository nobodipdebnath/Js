document.getElementById('button-add-money').addEventListener('click', function(event){
    event.preventDefault();

    const pinNumber = document.getElementById('pin-number-input').value;

    const inputAmount = document.getElementById('amount-input').value;

    if(pinNumber === '667733'){
        const mainBalance = document.getElementById('main-balance').innerText;

        const inputNumber = parseFloat(inputAmount);
        const amountNumber = parseFloat(mainBalance);

        const newBalance = inputNumber + amountNumber;

        document.getElementById('main-balance').innerText = newBalance;
    }
    else{
        alert('Something Wrong Please try again ! ')
    }
});

document.getElementById('button-cash-money').addEventListener('click', function(event){
    event.preventDefault();

    const inputAmount = document.getElementById('cash-out-input').value;

    const pinNumber = document.getElementById('pin-input').value;

    if(pinNumber === '667733'){
        const mainAmount = document.getElementById('main-balance').innerText;

        const inputNumber = parseFloat(inputAmount);
        const mainAmountNumber = parseFloat(mainAmount);

        const newBalance = mainAmountNumber - inputNumber;

        document.getElementById('main-balance').innerText = newBalance;
    }
    else{
        alert('Something Wrong Please try again !');
    }
});

document.getElementById('cash-out-button').addEventListener('click', function(event){
    event.preventDefault();
    
    document.getElementById('cash-out-form').classList.remove('hidden');

    document.getElementById('add-money-form').classList.add('hidden');
})

document.getElementById('add-money-button').addEventListener('click', function(event){
    event.preventDefault();
    
    document.getElementById('cash-out-form').classList.add('hidden');

    document.getElementById('add-money-form').classList.remove('hidden');
})
