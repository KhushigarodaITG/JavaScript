// ==== COMBO / CHAINING QUESTIONS ====
// // 16. Get doubled even numbers
// // Pehle even numbers filter karo, fir unko double karo using map.
// // Input: [1, 2, 3, 4] => Output: [4, 8]
// let arr = [1, 2, 3, 4];
// let res;
// let evenFilter = arr.filter((value) => {
//     if (value % 2 === 0) return true;
// });
// let double = evenFilter.map((value) => {
//     return value * 2;
// });
// console.log(double);

// // 17. Get names of users over 20
// // Users jinki age 20 se zyada ho unka naam return karo.
// // Input: [{ name: 'A', age: 20 }, { name: 'B', age: 25 }] => Output: ['B']
// let arr = [{ name: 'A', age: 20 }, { name: 'B', age: 25 }];
// let userNewAge = arr.map((value) => {
//     if (value.age > 20) return value.name;
// });
// console.log(userNewAge);

// // 18. Count how many values > 10
// // 10 se bade values kitne hain ye count karo.
// // Input: [5, 12, 18, 7] => Output: 2
// let count = 0;
// let arr = [5, 12, 18, 7, 10];
// let newArr = arr.map((value) => {
//     if(value > 10) count++;
//     return count;
// });
// console.log(count);


// // 19. Get even numbers and print each one
// // Even numbers ko filter karo aur unhe console pe print karo.
// // Input: [1, 2, 3, 4] => Output: console.log 2, 4
// let arr = [1, 2, 3, 4];
// let res;
// let evenFilter = arr.filter((value) => {
//     if (value % 2 === 0) console.log(value);
// });
// console.log(evenFilter);

// // 20. Create array of user descriptions
// // Har user ke name aur age ka string banao format: "Name is Age"
// // Input: [{ name: 'Sam', age: 30 }, { name: 'Lily', age: 22 }] => Output: ['Sam is 30', 'Lily is 22']
// let arr =  [{ name: 'Sam', age: 30 }, { name: 'Lily', age: 22 }];
// let userNewAge = arr.map((value) => {
//     res = ${value.name} is ${value.age};
//     return res;
// });
// console.log(userNewAge);

// // ==== BONUS QUESTION - TWO SUM (LeetCode Style) ====
// Question: // Aapko ek array of integers diya gaya hai aur ek target value. // Aapko do unique indices return karne hain jinke elements ka sum exactly target ke barabar ho. // Assume karo ki ek hi solution hoga, aur ek element ko sirf ek baar use kar sakte ho.
// Input: // nums = [2, 7, 11, 15], target = 9
// Output: // [0, 1]
// Explanation: // nums[0] = 2 aur nums[1] = 7 // 2 + 7 = 9, jo ki target ke barabar hai // Isliye output: [0, 1]
function twosum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i,j];
            }
        }
    }
}
let twoSumIndex = twosum([2, 5, 5,11], 10);
console.log(twoSumIndex);
