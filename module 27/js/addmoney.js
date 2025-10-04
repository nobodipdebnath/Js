document.getElementById('button-add-money').addEventListener('click',function(event){
    event.preventDefault();
    // console.log('add a event handler')

    const addMoney = document.getElementById('add-money-input').value;
    const pinNumber = document.getElementById('pin-number-input').value;
    // console.log(addMoney,pinNumber);

    if(pinNumber === '1234'){

        const balance = document.getElementById('current-balance').innerText;

        const newBalance = parseFloat(balance) + parseFloat(addMoney);
        console.log(newBalance);

        document.getElementById('current-balance').innerText = newBalance;

    } else{
        alert('Failed to add money.Please try again');
    }
})