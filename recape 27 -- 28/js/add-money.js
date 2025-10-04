document.getElementById('add-money-btn').addEventListener('click', function(event){
    event.preventDefault();

    const addMoney = document.getElementById('add-money-input').value;

    const pinNumber = document.getElementById('pin-number-input').value;

    if(pinNumber === '1234'){
        const balance = document.getElementById('account-balance').innerText;

        const newMoney = parseFloat(addMoney) + parseFloat(balance);

        document.getElementById('account-balance').innerText = newMoney;
    }
    else{
        alert('failed to add money !');
    }
})