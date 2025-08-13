function filterEven(arr) {
    let evenarr = [];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 == 0){
            evenarr += arr[i];
        }
    }
    return (evenarr.split(""));
}
let arr = [1,2,3,4];
console.log(filterEven(arr));
