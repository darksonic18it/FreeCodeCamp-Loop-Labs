function repeatStringNumTimes(str, num) {
  // 1. Create an empty string to hold the accumulated result
  let accumulatedString = "";

  // 2. Handle the "less than or equal to zero" condition
  if (num <= 0) {
    return "";
  }

  // 3. Loop 'num' times
  for (let i = 0; i < num; i++) {
    // 4. Add the input string to our accumulator
    accumulatedString += str;
  }

  // 5. Return the final repeated string
  return accumulatedString;
}

// Example usage:
console.log(repeatStringNumTimes("abc", 3)); // "abcabcabc"
console.log(repeatStringNumTimes("cat", 0)); // ""