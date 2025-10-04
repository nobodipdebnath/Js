const address = "Dhaka";
const part = address.slice(1,4);
// console.log(address);
// console.log(part);

const sentence = "i am a good and hard working person";
// console.log(sentence.split(" "));
// console.log(sentence.split('a'));

const friendsStr = "rakib, mehedi, samim, bijoy, nahid";
const friends = friendsStr.split(',');
console.log(friends)

const realFriends = [ 'rakib', 'mehedi', 'samim', ' bijoy', ' nahid' ];
console.log(realFriends.join());
console.log(realFriends.join("|"));
console.log(realFriends.join("-"));
