// function vowelcnt(mystring){
//     let count = 0;

//         // Loop the string
//         for (let i = 0; i < mystring.length; i++) {
//             let char = mystring[i].toLowerCase();
//             if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
//                 count++;
//             }
//         }
//        return count;
// }
// console.log(vowelcnt("khushi"));
function array(arr , x , y) {
  
for(let x in arr){
   let newArray = [];
if(x % 2 == 0){
    newArray += arr[x] * x;
}

else{
    newArray += arr[x] * y;
}
 console.log (newArray);
}

}
let arr = [4,2,4,6]
console.log(array(arr , 2 , 6))

 console.log (newArray);