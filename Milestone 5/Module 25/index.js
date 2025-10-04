//Option 01 : grtElementByTagName

const liCollection = document.getElementsByTagName('li');
// console.log(liCollection);

for(const li of liCollection){
    // console.log(li.innerText);
}

const allHeading = document.getElementsByTagName('h1');

for (const h1 of allHeading){
    // console.log(h1.innerText);
}


//Option 02: getElementById

const fruitsSection = document.getElementById('fruits-title');

fruitsSection.innerText = 'Fruits Changed by Java Script .'

const placesSection = document.getElementById('places-title');
 
//Option 03: getElementByClassName 

const places = document.getElementsByClassName('important-places');

for(const place of places){
    // console.log(place.innerText);
}

//QuerySelectorAll

//Option 04: querySelectorAll
//Option 05: querySelector

const someLi = document.querySelectorAll('.fruits-container li')
for(const li of someLi){
    // console.log(li.innerText);
}


