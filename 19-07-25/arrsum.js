function arrsum(arr){
    let sum = 0;
    for(let x of arr){
        if(typeof x == "number"){
            sum = sum + x;
        }
    }
    return sum;
}
let arr = [1, 2, 'a',3,"Str"];
console.log(arrsum(arr))