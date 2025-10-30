let numCount = 987654;
let count = 0;
while (numCount > 0) {
    numCount = Math.floor(numCount / 10);
    count++;
}
console.log(`Number of digits = ${count}`);
