function checkelement(arr, n) {
    for (let x of arr) {
        if (arr[x]=== n ){
            return true; 
        }
    }
    return false;
}
let arr = [1, 2, 3];
let n = 3;
console.log(checkelement(arr,n));