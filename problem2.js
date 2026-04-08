let valN = parseInt(prompt("Enter N:"));
let sCode = parseInt(prompt("Enter seed:"));
var iter = 0;

while (iter < 3) {
    if (valN % 2 === 0) valN = (valN / 2) + sCode;
    else valN = (valN * 3) + sCode;
    iter++;
}

let mid = Math.floor(valN / 10) % 10;
let resultMsg = "NO";

if (valN >= 100 && valN <= 999) {
    if (mid === sCode) resultMsg = "YES";
}

alert(resultMsg + ", " + valN);