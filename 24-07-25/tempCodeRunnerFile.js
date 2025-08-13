// let n = 21;
// let isprime = true;
// for (let i = 2; i < n; i++) {
//    if (n % i === 0) {
//       isprime = false;
//    }
// }
// if (isprime) {
//    return true;
// } else {
//    return false;
// }
// function check(num) {
//    for (let i = 2; i < num; i++) {
//       if (num % i == 0) {
//          return "it is composit";
//       }
//    }
//    return "it is prime number";
// }
// console.log(check(17))
function coprime(a, b) {
   for (let i = 1; i <= a; i++) {
      for (let i = 1; i <= b; i++) {
         if (a % i === 0 && b % i === 0) {
            console.log(i);
         }
      }
   }
}
