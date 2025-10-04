const max = Math.max(17, 47, 68, 99, 100)

const numbers = [122, 35, 577, 873748, 645, 987];

const arrayMax = Math.max(...numbers);
console.log(...numbers);
console.log(arrayMax);

// use spread operator to copy

const nums = [4, 5, 87, 9];
const nums2 = nums;
nums2.push(12);
console.log(nums);
console.log(nums2);
nums.push(100);
const nums3 = [...nums];

console.log(nums3);

