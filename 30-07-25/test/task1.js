/*
  🧩 Question1: Count Words Longer Than 3 Letters

  ✅ Task:
  Given a sentence (a string), write a function that returns how many words in it are longer than 3 characters.

  📌 Instructions:
  - Create a function with a **clear and meaningful name**
  - The function should **accept a sentence as input** (a string).
  - The function should return a number — the count of words longer than 3 letters.
  📝 Input Example:
  let sentence = "JavaScript is super fun to learn";

  🎯 Expected Output:
  4

*/

function checkWords(str) {
    str = str.trim();
    let arr = str.split("");
    console.log(arr);
    
    let count = 0;
    for (let i of arr) {
        if (i != "") {
            if(i.length >= 3)
            count++;
        }
    } 
    return count;
};
console.log(checkWords("JavaScript is super fun to learn"));