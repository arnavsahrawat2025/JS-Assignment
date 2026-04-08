let low = parseInt(prompt("Enter L:"));
let high = parseInt(prompt("Enter R:"));
let kFactor = parseInt(prompt("Enter K:"));
let totalFound = 0;

for (var num = low; num < high; num++) {
    if (num % kFactor == 0) {
        let sNum = num.toString();
        if (sNum.indexOf("0") == -1) {
            let dSum = 0;
            let tempNum = num;
            while (tempNum > 0) {
                dSum += tempNum % 10;
                tempNum = Math.floor(tempNum / 10);
            }
            
            let pFlag = true;
            if (dSum < 2) pFlag = false;
            for (var f = 2; f <= Math.sqrt(dSum); f++) {
                if (dSum % f == 0) pFlag = false;
            }
            if (pFlag) totalFound++;
        }
    }
}
alert(totalFound);