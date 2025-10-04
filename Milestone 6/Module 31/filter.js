const numbers = [1, 5, 6, 4, 15];

const players = [67, 54.7, 76, 54, 98, 78.0];
// const result = players.filter(p => p > 50);
const result = players.filter(p => p % 2 === 1);
// console.log(result);

const friends = ['Mehedi', 'Bijoy', 'Nahid', 'Munna', 'tim', 'Q'];

const oddFriends = friends.filter(friend => friend.length > 4);
console.log(oddFriends);