function min(a, b) {
    if (a < b) {
        return a;
    }
    else {
        return b;
    }
    function findSecMin() {
        for (let i of arr) {
            minvalue = min(minvalue, i);
            if (i === minvalue) {
                return i;
            }
        }
        return i;
    }
}

let minvalue;
let arr = [1, 2, 3, 4, -5];
console.log(minvalue);