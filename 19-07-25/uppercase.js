function findmiddlechar(str, length){
    if(length % 2 == 0){
        evenstr = str.slice(length / 2 - 1);
        return evenstr;
    }
    else {
        oddstr = str.slice(length / 2);
        return oddstr;
    }
}
let str = "seven";
let length = str.length;
console.log(findmiddlechar(str, length));