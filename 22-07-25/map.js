// let arr = [1,2,3];
// // let array = arr.toString;
// let newarr = arr.map((value, index) => {
//    return value.toString();
// });
// console.log(newarr);
// let arr = ["abha", "khushi", "jaya", "priyanshi", "rohni"];
// let age = [16,3,45,56];
// // let array = arr.toString;
// let newarr = arr.map((value, index) => {
//     let obj1 = {
//         name :value,
//         age : age[index]
//     }
//     return obj1
// });
// console.log(newarr);
let arr = ["1", "2", "3", "4", "5"];
// let array = arr.toString;
let newarr = arr.map((value) => {
    let num = +value;
   let table = [];
   for(let i = 1; i <= 10; i++){
    table.push(num*i);
   }
   return table;
});
console.log(newarr);