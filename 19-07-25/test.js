function solve(arr) {
    for (let x in arr) {
        let newArray = [];
        if (x % 2 == 0) {
            newArray += arr[x].toUpperCase();
        }
        else {
            newArray += arr[x].toLowerCase();
        }
        console.log(newArray);
    }
}
let arr = ["a", "b", "c"];
console.log(solve(arr));