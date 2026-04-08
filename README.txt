# JS-Assignment: Set 4 (Condition-First Style)

## Approach and Complexity

1. **Problem 1 (Digit Gatekeeper)**: 
   - [cite_start]**Approach**: I used `indexOf("0")` to quickly verify that the number does not contain the digit 0[cite: 409]. [cite_start]The prime check for the digit sum is handled by a manual boolean flag (`pFlag`) and a loop that checks for divisors up to the square root of the sum[cite: 262].
   - **Complexity**: O((R - L) * D), where D is the number of digits.

2. **Problem 2 (Roll-Seed Lock)**: 
   - **Approach**: Implemented a `while` loop with a manual iterator to process the 3 transformation steps[cite: 338]. The "YES/NO" logic is structured using nested `if` statements for clarity, and the middle digit is isolated using `Math.floor()`[cite: 257, 293].
   - **Complexity**: O(1).

3. **Problem 3 (Mirror Corridor)**: 
   - **Approach**: Used a `while(true)` infinite loop with a manual `break` condition to find the smallest X[cite: 346]. Palindrome checking is performed via direct string index comparison (`str[i]`) rather than array methods to demonstrate a more fundamental algorithmic approach[cite: 426].
   - **Complexity**: O(10000).

4. **Problem 4 (Fare Calculator)**: 
   - **Approach**: Calculated the base fare and used combined assignment operators (like `+=` and `*=`) to apply surcharges for delays and distance[cite: 233]. Final output is rounded using `Math.ceil()`[cite: 256].
   - **Complexity**: O(1).

5. **Problem 5 (Skipping Numbers)**: 
   - [cite_start]**Approach**: Utilized a `for` loop to track the integer `m`[cite: 322]. [cite_start]A "not equal" (`!=`) condition ensures that numbers divisible by `seed + 2` are excluded from the running sum until the target `N` is met[cite: 283].
   - **Complexity**: O(m).

6. **Problem 6 (Contest Score Judge)**: 
   - [cite_start]**Approach**: Calculated the raw score using arithmetic operators[cite: 233]. [cite_start]Sequential `if` blocks handle the negative score correction and the total question count penalty[cite: 293]. [cite_start]The final status is determined by comparing the result to the 60-point passing threshold[cite: 632].
   - **Complexity**: O(1).