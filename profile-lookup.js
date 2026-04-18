function lookUpProfile(name, prop) {
  // 1. Loop through the contacts array
  for (let i = 0; i < contacts.length; i++) {
    
    // 2. Check if the current contact's firstName matches the input 'name'
    if (contacts[i].firstName === name) {
      
      // 3. If the name matches, check if they have the specific property ('prop')
      if (contacts[i].hasOwnProperty(prop)) {
        // Match found and property exists! Return the value.
        return contacts[i][prop];
      } else {
        // Name found, but they don't have that specific property
        return "No such property";
      }
    }
  }

  // 4. If the loop finishes and we never found the name, it's not in the list
  return "No such contact";
}

// Test cases
console.log(lookUpProfile("Akira", "lastName")); // "Laine"
console.log(lookUpProfile("Harry", "likes"));    // ["Hogwarts", "Magic", "Hagrid"]
console.log(lookUpProfile("Sherlock", "age"));   // "No such property"
console.log(lookUpProfile("Watson", "number"));  // "No such contact"