let arr = [1, 345, 65, 87, 87,45,67,45];
function helper(a,b){
    return a - b;
}
arr.sort((a,b) => {
    return b - a;
});
console.log(arr);
function helper(a,b){
    return b - a;
}
arr.sort((a,b) => {
    return a - b;
});
console.log(arr);