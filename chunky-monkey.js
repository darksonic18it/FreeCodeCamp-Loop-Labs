function chunkArrayInGroups(arr, size) {
  // 1. Create an empty array to hold our chunks
  let result = [];

  // 2. Loop through the array, incrementing by the 'size' each time
  for (let i = 0; i < arr.length; i += size) {
    // 3. Slice a chunk from the current index (i) to (i + size)
    let chunk = arr.slice(i, i + size);
    
    // 4. Push that chunk into our result array
    result.push(chunk);
  }

  // 5. Return the final two-dimensional array
  return result;
}

// Example usage:
console.log(chunkArrayInGroups(["a", "b", "c", "d"], 2)); 
// Output: [["a", "b"], ["c", "d"]]