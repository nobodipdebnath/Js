document.getElementById('login-btn').addEventListener('click', function(event){
    event.preventDefault();
    // console.log('log in button clicked');
    const phoneNumber = document.getElementById('phone-number').value;
    // console.log(phoneNumber);

    const pinNumber = document.getElementById('pin-number').value;
    // console.log(pinNumber);

    if(phoneNumber === '017' && pinNumber === '1234'){
    // console.log('You are log in');
    window.location.href = '../home.html';
    }
    else{
    alert('Wrong phone number or pin');
    }
})

