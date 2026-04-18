function mutation(arr) {
  // 1. Normalize both strings to lowercase
  const target = arr[0].toLowerCase();
  const test = arr[1].toLowerCase();

  // 2. Loop through each character in the SECOND string
  for (let i = 0; i < test.length; i++) {
    // 3. Check if the current character exists in the first string
    // indexOf returns -1 if the character is NOT found
    if (target.indexOf(test[i]) === -1) {
      return false; // Found a missing letter, so exit early with false
    }
  }

  // 4. If the loop finishes without returning false, 
  // it means every letter was found.
  return true;
}

// Test cases
console.log(mutation(["hello", "hey"]));   // false
console.log(mutation(["Alien", "line"])); // true