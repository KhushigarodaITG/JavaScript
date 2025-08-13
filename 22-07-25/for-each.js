// let arr = [1,4,9,16,25,3,3];
// let count = 0;
// arr.forEach(function(value, index,arr){
//     console.log(`the index of array are ${index} and value ${value}`);

// });
let arr = [1, 4, 9, 16, 25, 3, 3];
let count = 0;
arr.forEach((value, index, arr) => {
    if (index % 2 == 1) {
        console.log(`the index of odd are ${index} and value ${value}`);
    }
});