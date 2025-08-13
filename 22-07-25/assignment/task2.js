// ==== FOREACH QUESTIONS ====
// // 6. Print each element of an array
// // forEach use karke array ke har element ko console par print karo.
// // Input: [1, 2, 3] => Output: console.log 1, 2, 3
// let arr = [1, 2, 3];
// arr.forEach(function(value){
//     console.log(value);
// });

// // 7. Sum all values in an array using forEach
// // forEach ka use karke array ke sabhi values ka sum nikalna hai.
// // Input: [1, 2, 3] => Output: 6
// let arr = [1, 2, 3];
// let sum = 0;
// arr.forEach(function(value){
//     sum = sum + value;
// });
// console.log("sum is: ", sum);

// // 8. Capitalize first letter of each string (in-place)
// // Lowercase strings ke array ko modify karke har word ka pehla letter capital banao.
// // Input: ['apple', 'banana'] => Output: ['Apple', 'Banana']
// let arr = ['apple', 'banana'];
// let str;
// arr.forEach((value) => {
//     str = value.charAt(0).toUpperCase() + value.slice(1);
//     arr.push(str);
// });
// console.log(arr);


// // 9. Push squared values to a new array
// // Array ke har number ka square nikalke naye array mein daalo using forEach.
// // Input: [2, 3, 4] => Output: [4, 9, 16]
// let arr = [2,3,4];
// let newArr = [];
// let square;
// arr.forEach(function(value){
//     square = value * value;
//     newArr.push(square);
// });
// console.log(newArr);

// // 10. Log index and value for each array element
// // forEach ka use karke index aur value dono ko print karo in format: "Index X: value"
// // Input: ['a', 'b'] => Output: "Index 0: a", "Index 1: b"
// let arr = ['a', 'b'];
// arr.forEach(function(value, index){
//     console.log(`Index ${index}: ${value}`);
// });


