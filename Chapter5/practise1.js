function countVowels(str) {
    let count = 0;
    for(const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
       count++;
        }
    }
    console.log(count);
}
countVowels("AnishChaudhary");


//Arrow function for performming same tasks
const countVow = (str) => {
    let count = 0;
    for(const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
       count++;
        }
    }
    console.log(count);
}
countVow("AnishChaudhary");