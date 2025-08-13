// function getGuess(a) {
//     let guess;
//     while(true){
//         let guess = +prompt("enter your guessed number: ");
//         if(guess < a){
//             console.log(`guessed number is less than a.`);
//             count++;
//         }
//         else if(guess > a){
//             console.log(`guessed number is greater than a.`);
//             count++
//         }
//         else{
//             console.log(`you guess number in ${count} attempt.`);
//             break;
//         }
//     }
//   return guess;
// }
// let a = 50;
// let count = 1;
// getGuess(a);
function getsum(sum) {

    let str = prompt("enter the string of number: ");

    for (let x = 0; x < str.length; x++) {

        if (num >= 0 && num <= 9) {

            sum = sum + num;

        }

    }

    console.log("sum is : ", sum);

}

let sum = 0;

getsum(sum);