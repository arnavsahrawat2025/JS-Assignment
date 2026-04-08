let limitN = parseInt(prompt("Enter N:"));
let seedVal = parseInt(prompt("Enter seed:"));
let runningSum = 0;
let mCounter = 0;
let divisor = seedVal + 2;

for (mCounter = 1; runningSum < limitN; mCounter++) {
    if (mCounter % divisor != 0) {
        runningSum += mCounter;
    }
}

alert("m: " + (mCounter - 1) + ", sum: " + runningSum);