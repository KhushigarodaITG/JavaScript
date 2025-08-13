// function checkword(){
//     a = a + b;
//     b = a - b;
//     a = a - b;
//     console.log(a,b);
// }
// let srt = "i love coding";
// console.log(swap(2,3));
function solve(str) {
    let arr = str.split(" ");
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == "love") {
            return true;
        }
        return false;
    }
}
let str = ("I love coding", "love");
console.log(solve(str));


