let arr = [];
let firstnum = 0, 
secondnum = 1, next, n = 10;
arr.push(firstnum, secondnum);
for(i = 0; i <= n; i++){
    next = firstnum + secondnum;
    firstnum = secondnum;
    secondnum = next;
    arr.push(next);
}
console.log(arr);