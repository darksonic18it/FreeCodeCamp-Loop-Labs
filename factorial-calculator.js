// 1. Declare num and assign a number between 1 and 20
let num = 5; 

// 2. Create the factorialCalculator function
function factorialCalculator(n) {
  // 3. Declare result and assign it the value of 1
  let result = 1;

  // Use a loop to iterate from 1 to n (inclusive)
  for (let i = 1; i <= n; i++) {
    // Multiply the result variable by the current number (i)
    result *= i; 
  }

  return result;
}

// 4. Call the function and assign the result to 'factorial'
let factorial = factorialCalculator(num);

// 5. Store the final output in the required format
let resultMsg = "Factorial of " + num + " is " + factorial;

// 6. Output the value to the console
console.log(resultMsg);