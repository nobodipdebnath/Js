const sections = document.querySelectorAll('section');
for(const section of sections){
    section.style.border = '2px solid black';
    section.style.marginBottom = '10px';
    section.style.borderRadius = '24px';
    section.style.padding = '20px';
    section.style.backgroundColor = 'lightpink';
}

// const placesContainer = document.getElementById('places-container');
// placesContainer.style.backgroundColor = 'yellow';

const placesContainer = document.getElementById('places-container');
placesContainer.classList.add('yellow-bg');
