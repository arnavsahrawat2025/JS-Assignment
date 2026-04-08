let baseFee = parseInt(prompt("Enter base:"));
let dist = parseInt(prompt("Enter distance:"));
let lateMin = parseInt(prompt("Enter minutesLate:"));
let sKey = parseInt(prompt("Enter seed:"));

let total = baseFee + (7 * dist);

if (lateMin > 15) total += 20;
if (dist > 10) total *= 1.1;

if (sKey % 2 != 0) total -= sKey;
else total += sKey;

let finalOut = Math.ceil(total / 5) * 5;
alert(finalOut);