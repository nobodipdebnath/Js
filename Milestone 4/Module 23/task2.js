function smallestFriend(friends){
    let smallest = friends[0];
    for(const friend of friends){
        if(smallest < friend){
            smallest = friend;
        }
    }
    return smallest;
}
const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed', 'ro'];
const result = smallestFriend(heights2);
console.log('Lowest friend is :', result);