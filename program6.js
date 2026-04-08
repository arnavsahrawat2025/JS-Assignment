let ans_a = parseInt(prompt("Enter a:"));
let ans_b = parseInt(prompt("Enter b:"));
let ans_c = parseInt(prompt("Enter c:"));

let rawScore = (3 * ans_a) + ans_b - (2 * ans_c);

if (rawScore < 0) {
    rawScore = 0;
}

if ((ans_a + ans_b + ans_c) > 50) {
    rawScore = rawScore - 10;
}

let verdict = "FAIL";
if (rawScore >= 60) verdict = "PASS";

alert(rawScore + ", " + verdict);