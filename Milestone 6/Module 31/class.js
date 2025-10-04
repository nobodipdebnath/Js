const products =[
    {id : 1, name : 'Lenovo', price : 65000},
    {id : 2, name : 'Hp', price : 71000},
    {id : 3, name : 'Dell', price : 45000},
    {id : 4, name : 'Apple', price : 165000},
];

//has some properties, method 
class Product{
    country ='Bangladesh'
    constructor(name){
        this.name = name;
    }
    speak(talk){
        console.log(`Talking about ${talk}`);
    }
}

const lenovo =new Product('Buy a lenovo laptop');
// console.log(lenovo);
// lenovo.speak('Thank You !.')

class Teacher {
    constructor(name, subject){
        this.name = name;
        this.subject = subject;
    }
    lecture(){
        console.log('Sir is teaching Math');
    }
}

const tapan = new Teacher('Tapan sir', 'Physics');
console.log(tapan);

const rashid = new Teacher('Rasid Sir', 'Chemistry');
console.log(rashid);