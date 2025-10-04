class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    sleep(){
        console.log(`sleeping now ${this.name}`);
    }
    activity(){
        this.sleep()
;    }
}

const kodom = new Person('nobodip debnath', 19);
console.log(kodom);
kodom.sleep();

const badam = new Person('kaca Badam', 23);
badam.sleep();

// vejal

const lazy = kodom.sleep();
lazy();