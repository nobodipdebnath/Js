const address = 'Thakurgaun';
const part = address.slice(3, 6);
console.log(part);

const sentence = 'I am a good and hard working person';
console.log(sentence.split(' '));
console.log(sentence.split('a'));

const friend = 'Mehedi,Samim,Rakib,Sabbir,Moko';
const friends = friend.split(',');
console.log(friends);

const realFriend = ['Mehedi,Samim,Rakib,Sabbir,Moko'];
console.log(realFriend.join());
console.log(realFriend.join('|'));
console.log(realFriend.join('+'));