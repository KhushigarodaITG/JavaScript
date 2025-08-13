// ==== FILTER QUESTIONS ====
// // 11. Filter out odd numbers
// // Sirf even numbers ko rakhna hai aur odd numbers ko hata do.
// // Input: [1, 2, 3, 4] => Output: [2, 4]

// let arr = [1, 2, 3, 4];
// let newarr1 = arr.filter((value) => {
//     if (value % 2 === 0) return true;
// });
// console.log(newarr1);

// // 12. Get users older than 18
// // User objects mein se unko rakhna hai jinki age 18 se zyada ho.
// // Input: [{ age: 17 }, { age: 19 }] => Output: [{ age: 19 }]
// let arr = [{ age: 17 }, { age: 19 }];
// let newarr1 = arr.filter((value) => {
//      return value.age > 18;
// });
// console.log(newarr1);

// // 13. Remove falsy values
// // Array mein se saare falsy values (false, 0, '', null, undefined, NaN) ko hatao.
// // Input: [0, 1, false, 'hello', null] => Output: [1, 'hello']
// let arr = [0, 1, false, 'hello', null];
// let newArr = arr.filter((value) => {
//     if(Boolean(value)){
//         return true
//     }
//     return false
// });
// console.log(newArr);

// // 14. Get strings longer than 3 characters
// // Sirf un strings ko return karo jinki length 3 se zyada ho.
// // Input: ['hi', 'hello'] => Output: ['hello']
// let arr = ['hi', 'hello'];
// let newArr = arr.filter((value) => {
//     if(value.length > 3){
//         return true
//     }
//     return false
// });
// console.log(newArr);

// 15. Filter by property existence
// Sirf un objects ko return karo jinke paas specific property ho, jaise 'active'.
// Input: [{ name: 'X' }, { name: 'Y', active: true }] => Output: [{ name: 'Y', active: true }]
let arr =  [{ name: 'X' }, { name: 'Y', active: true }];
let newArr = arr.filter((value , i , arr) => {
    if(value.active){
        return true
    }
    return false
});
console.log(newArr);


