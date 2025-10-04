document.getElementById('button-login').addEventListener('click', function(event){
    event.preventDefault();

    const phoneNumber = document.getElementById('phone-number').value;

    const pinNumber = document.getElementById('pin-number').value;

    if(phoneNumber === '01312203474' && pinNumber === '667733'){
        window.location.href = 'home.html';
    }
    else{
        alert('Phone Number or Pin Number id Wrong ! Please try again . ')
    }
});
