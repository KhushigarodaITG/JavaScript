
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let newarr1 = arr.filter((value) => {
//     if (value % 2 == 0) return true;
// });
// let newarr2 = arr.filter((value) => {
//     if (value % 2 == 1) return true;
// });
// console.log(newarr1, newarr2);
let arr = [1, 2, 3, 4, 5, "piyush", "khushi", "jiya", "anushka", "shivani"];
let newarr1 = arr.filter((value) => {
    if (typeof value == "string") return true;
});

console.log(newarr1);