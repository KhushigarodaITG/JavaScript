// let arr = [1, 2, 3, 4];
// for(let i = 0; i < arr.length; i++){
//         temp = arr[i];
//         arr[i] = arr[j];
//         arr[j] = arr[i];
// }
// console.log(arr);
function greater(a, b) {
    if (a < b) {
        return a;
    }
    else {
        return b;
    }
}
let max;
let arr = [1,2,3,4];
for(let i of arr){
    max = greater(max, i);
}
console.log(max);

