document.getElementById('btn-login').addEventListener('click', function(event){
    event.preventDefault();
    const numberLogin = document.getElementById('number-login').value;
    const pinNumberLogin = document.getElementById('pin-login').value;
    if(numberLogin === '01312203474' && pinNumberLogin === '667733'){
        console.log('You are login....');
        window.location.href = 'file/home.htm';
    } else{
        alert('Number or pin is Invalid Please try again!!.')
    }

})