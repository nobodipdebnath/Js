const student ={
    name : 'Nobodip Debnath',
    id : 617737,
    address : 'Bhulli',
    isSingle : true,
    friend : ['samim', 'mehedi', 'moko', 'rakib'],
    movies: [
        {
            name : 'Fiter action',
            year : 2024,
        },
        {
            name : 'anemel',
            year : 2024,
        }
    ],
    act : function(){
        console.log('Acciting like my Ex ..');
    },
    car: {
        brand : 'Toyota Supra',
        price : 12000000,
        made : 2024,
        model : 'Mk5',
        other : {
            models : 'mk4',
            country : 'USA',
            cost : 12888888,
        }
    }
}
console.log(student.act());
