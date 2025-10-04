const products =[
    {id: 1, name: 'lenovo', price: 65000},
    {id: 2, name: 'dell', price: 45000},
    {id: 3, name: 'hp', price: 40000},
    {id: 4, name: 'Mack Book', price: 150000},
]

// similar
// has some properties, method

class product{
    country = 'bangladesh';
    constructor(name){
        this.name = name;
    }
    speak(talk){
        console.log(`talking about ${talk}`);
    }
}

const lenovo = new product('lenovo')
// console.log(lenovo);
// lenovo.speak('nobodip Debnath')

class Teacher{
    constructor(name, subject, address){
        this.name = name;
        this.subject = subject;
        this.address = address;
    }
    lecture(){
        console.log('sir is teaching Math');
    }
}

const tapan = new Teacher('topon sir', 'physics', 'dhaka');
console.log(tapan);

const rosid = new Teacher('Rosid Sir', 'Chemistry', 'Thakurgoun');
console.log(rosid);