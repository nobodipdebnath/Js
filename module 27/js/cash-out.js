document.getElementById('button-cash-out').addEventListener('click', function(event){
    event.preventDefault();
    // console.log('cash out');

    const amount = document.getElementById('cash-out-input').value;

    const pinNumber = document.getElementById('cash-out-pin').value;

    if(pinNumber === '1234'){

        const balance = document.getElementById('current-balance').innerText;

        const newBalance = balance - amount;

        document.getElementById('current-balance').innerText = newBalance;
    }
    else{
        alert('Request faild . please try again')
    }
});
