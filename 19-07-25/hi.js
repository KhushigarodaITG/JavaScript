function solve(str) {
    let arr = str.split(" ");
    for (let i = 0; i < arr.length; i++) {
        if (arr[0] == "Hi") {
            return true;
        }
        return false;
    }
}
let str = "Hi there";
console.log(solve(str));