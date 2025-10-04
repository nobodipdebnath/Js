const numbers = [1, 5, 7, 83, 456];
const players = [75, 67, 53, 87, 65, 58];
// const selected = players.filter(p => p > 70);
// const selected = players.filter(p => p > 80);
// const selected = players.filter(p => p % 2 === 1);
const selected = players.filter(p => p % 2 === 0);
console.log(selected);

const oddFriende = ['Nobodip', 'tom', 'Maisha', 'mina'];

const friend = oddFriende.filter(fri => fri.length > 4 )
console.log(friend);
