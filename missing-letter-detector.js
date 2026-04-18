function fearNotLetter(str) {
  for (let i = 0; i < str.length - 1; i++) {
    // 1. Get the character code of the current letter
    let currentCode = str.charCodeAt(i);
    // 2. Get the character code of the NEXT letter
    let nextCode = str.charCodeAt(i + 1);

    // 3. If the next letter is NOT the immediate successor...
    if (nextCode !== currentCode + 1) {
      // 4. Return the letter that SHOULD have been there
      return String.fromCharCode(currentCode + 1);
    }
  }

  // 5. If the loop finishes, no letters were missing
  return undefined;
}

// Test cases
console.log(fearNotLetter("abce"));     // "d"
console.log(fearNotLetter("abcdefghjklmno")); // "i"
console.log(fearNotLetter("abcdefg"));  // undefined