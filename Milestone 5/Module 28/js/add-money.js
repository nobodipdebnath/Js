document.getElementById('add-money').addEventListener('click', function(event){
    event.preventDefault();

    const pinNumber = document.getElementById('add-money-pin-number').value;
    const inputAmount = document.getElementById('add-money-input-amount').value;

    if(pinNumber === '667733'){
        const mainAmount = document.getElementById('main-amount').innerText;

        const newAmount = parseFloat(inputAmount) + parseFloat(mainAmount);
        document.getElementById('main-amount').innerText = newAmount;
    }
    else{
        alert('Add money failed please try again !')
    }
});


document.getElementById('cash-out').addEventListener('click', function(event){
    event.preventDefault();

    const pinNumber = document.getElementById('cash-out-pin-number').value;
    const inputAmount = document.getElementById('cash-out-input-amount').value;

    if(pinNumber === '667733'){
        const mainAmount = document.getElementById('main-amount').innerText;

        document.getElementById('main-amount').innerText = parseFloat(mainAmount) - parseFloat(inputAmount);
    }
    else{
        alert('Cash Out Failed Please try again ! ')
    }
})