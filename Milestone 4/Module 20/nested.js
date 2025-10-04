const school ={
    name : 'Institute',
    class : ['cst','aidt', 'food', 'rsc'],
    events : ['science fair'],
    unique: {
        color: 'blue',
        result :{
            gpa : 5,
            merit : 'top',
        }
    }
}
console.log(school.unique.color);
school.unique.result.merit = 'last';
console.log(school.unique.result.merit);
school.events[0] = '16 december';
console.log(school.events[0]);
delete school.class;
console.log(school);