document.getElementById('button-add-money').addEventListener('click', function(event){
    event.preventDefault();


    //Get Pin Number
    const PinNumber = document.getElementById('pin-number-input').value;

    // get input Amount
    const inputAmount = document.getElementById('amount-input').value;


    //Wrong Way to validate pin number
    if(PinNumber === '667733'){

        //get Main Amount
        const mainAmount = document.getElementById('main-balance').innerText;

        //Add the Money 
        const addMoneyNumber = parseFloat(inputAmount);
        const balanceNumber = parseFloat(mainAmount);

        const newBalance = addMoneyNumber + balanceNumber;
        // Update the balance in UI
        document.getElementById('main-balance').innerText = newBalance;
    } else{
        alert('Something Wrong Please try again ! ');
    }
})