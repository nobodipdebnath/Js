const numbers = [12, 10, 8, 15, 7];

const doubled = numbers.map(num => num * 2);
// console.log(doubled);

const bonus = numbers.map(num => num + 5);
// console.log(bonus);

const half = numbers.map(num => num / 2);
// console.log(half);

const friends = ['Mehedi', 'Bijoy', 'Nahid', 'Munna'];
const lengths = friends.map(friend => friend.length);
// console.log(lengths);
 
const firstLetter = friends.map(friend => friend[0]);
console.log(firstLetter);