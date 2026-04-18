function findLongestWordLength(str) {
  // 1. Split the string into an array of words using spaces
  const words = str.split(' ');
  
  // 2. Initialize a variable to keep track of the maximum length
  let maxLength = 0;

  // 3. Iterate through the array of words
  for (let i = 0; i < words.length; i++) {
    // 4. Compare the current word's length to the current max
    if (words[i].length > maxLength) {
      maxLength = words[i].length;
    }
  }

  // 5. Return the final maximum length found
  return maxLength;
}

// Example usage:
const result = findLongestWordLength("The quick brown fox jumped over the lazy dog");
console.log(result); // Output: 6 (because "jumped" is the longest)