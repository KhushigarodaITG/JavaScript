function addelement(arr){
    arr.splice(0, 0, 1); 
    return arr;
}
let arr = [,3, 4,5];
console.log( addelement(arr))