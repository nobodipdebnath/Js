
//Where to add
const placeList = document.getElementById('places-list');
// console.log(placeList);

//what to be add
const li = document.createElement('li');
li.innerText = 'Pahar Toli Bon';

//add the child
placeList.append(li);

//Where to add
const mainContainer = document.getElementById('main-content');
// console.log(mainContainer);


//what to be added
const section = document.createElement('section');
const h1 = document.createElement('h1');
h1.innerText = 'My Food List';
// section.append(h1);

const ul = document.createElement('ul');
const li1 = document.createElement('li');
li1.innerText = 'Apple';
ul.appendChild(li1);

const li2 = document.createElement('li');
li3.innerText = 'Banana';
ul.appendChild(li2);

const li3 = document.createElement('li');
li3.innerText = 'Mango';
ul.appendChild(li3);

section.appendChild(ul);



mainContainer.appendChild(section);
const sectionDevice = document.createElement('section');
sectionDevice.innerHTML = `
<h1>My Device Section</h1>
<ul>
    <li>Laptop</li>
    <li>Mobile</li>
    <li>Tablet</li>
</ul>
`

mainContainer.appendChild(sectionDevice);
