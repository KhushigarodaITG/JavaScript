function swapnumbers(res,i ,j){
    temp = res[i];
    res[i] = res[j];
    res[j] = temp;
}
let res = [1, 2, 3, 4];
let arr = swapnumbers(res, 0, 1);
// console.log("before swaping values of a and b are: ", a,b);
console.log(res);
