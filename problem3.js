let nInput = parseInt(prompt("Enter N:"));
let kInput = parseInt(prompt("Enter K:"));
let xVal = 0;
let finalX = -1;

while (true) {
    if (xVal > 10000) break;
    let current = nInput + xVal;
    if (current % kInput == 0) {
        let str = "" + current;
        let isPal = true;
        for (var i = 0; i < str.length / 2; i++) {
            if (str[i] !== str[str.length - 1 - i]) isPal = false;
        }
        if (isPal) {
            finalX = xVal;
            break;
        }
    }
    xVal++;
}
alert(finalX);