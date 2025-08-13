// function table(a, n, sum) {
//     let i = 1;
//     while (i <= n) {
//         res = (i * a) * 2;
//         sum += res;
//         console.log(res);
//         i++
//     }
//     // console.log("sum is",sum);
//     return sum;
// }

// let a = 1;
// let n = 50;
// let sum = 0;
// sum = table(1, 50, sum);
// console.log("sum is", sum);



// function solve(str) {
//     str = str.trim();
//     let arr = str.split(" ");// console.log(arr);
//     let count = 0; 
//     for (let s of arr) {
//         if (s != "") { count++; }
//     } return count;
// } 
// let res = solve;


function solve(str) {
    str = str.trim();
    let arr = str.split(" ");// console.log(arr);
    let count = 0; for (let s of arr) {
        if (s != "") { count++; }
    } return count;
} let res = solve("    i        name      is robert        ");
console.log(res);

// function solve(str) {
//     str = str.trim();
//     let arr = str.split("");
//     let newStr = "";
//     for (let s of arr) {
//         if (s != "") {
//             let upperCaseChar = s[0].toUpperCase();
//             for (let i = 1; i < s.length; i++) {
//                 upperCaseChar += s[i];
//             }
//             upperCaseChar += " "
//             newStr += upperCaseChar;
//         }
//     }
//     return newStr;
//     // return count;
// }
// let res = solve("my  name  is robert  ");
// console.log(res);

// function solve(a, b) {
//     a = a.toLowerCase();
//     b = b.toLowerCase(); return a == b
// } let res = solve("javascript", "Javascript");
// console.log(res);

// function solve(str) {
//     let len = str.length;
//     let i = 0; let j = len - 1;
//     while (i <= j) {
//         if (str[i] != str[j]) return false; i++;
//         j--;
//     }
//     return true;
// }
// let res = solve("was i a car or a cat i saw"); console.log(res); ś