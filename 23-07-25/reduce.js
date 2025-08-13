// let arr = ['A', 'B', 'C'];
// let res = arr.reduce((newArr, value, index) => {
//     if(index == arr.length-1){
//         return newArr + value;
//     }
//     return newArr + value + " and ";
// }, "");
// console.log(res);
function myfunction(n){
    let arr = [];
for(let i = 1; i <= n; i++){
    arr.push(i);
}
let res = arr.reduce((fact, value, index) => {
    return  fact * value;;
}, 1);
return res;
}
console.log(myfunction(8));

