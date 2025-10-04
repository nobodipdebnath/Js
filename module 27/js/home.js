document.getElementById('button-add-money').addEventListener('click',function(event){
    event.preventDefault();
    // console.log('money add');

    const addMoneyInput = document.getElementById('add-money-input').value;
    // console.log(addMoneyInput);

    const pinNumberInput = document.getElementById('pin-number-input').value;
    // console.log(pinNumberInput);

    if(pinNumberInput === '1234'){
        // console.log('adding money to your account');

        const balance = document.getElementById('current-balance').innerText;
        // console.log(balance);

        const addMoneyNumber = parseFloat(addMoneyInput);

        const balanceNumber = parseFloat(balance);

        const newBalance = addMoneyNumber + balanceNumber;
        // console.log(newBalance);

        document.getElementById('current-balance').innerText = newBalance;

    }
    else{
        alert('Please try again');
    }
})