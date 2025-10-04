const school = {
    name : 'TPI',
    class : ['cst', 'food'],
    events : ['Science fair', 'Bijoy Dibos', '21 feb'],
    unique: {
        color : 'blue',
        result: {
            gpa: 5,
            merit: 'top'
        }
    }
}
// console.log(school.unique.color);
school.unique.result.merit ='top top top most';
console.log(school.unique.result.merit);
school.events[1] = "16 Dec";
console.log(school.events[1]);
delete school.class;
console.log(school);
