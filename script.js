// part 1
// Fizz buzz 
// Loop through numbers 1 to 100.
// If divisible by 3, log "Fizz".
// If divisible by 5, log "Buzz".
// If divisible by both 3 and 5, log "Fizz Buzz".
// Otherwise, log the number.
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) {
    console.log("Fizz Buzz"); // Check 3 and 5 first (LCM = 15)
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// // Feeling loopy 

// Parse a CSV string into rows and cells, handling:
// Commas (,) as cell separators.
// Newlines (\n) as row separators.
// Log each row's cells individually.

// function parseCSV(csvString) {
//   let currentCell = '';
//   let currentRow = [];
//   let allRows = [];

//   for (let i = 0; i < csvString.length; i++) {
//     const char = csvString[i];

//     if (char === ',') {
//       // End of cell
//       currentRow.push(currentCell);
//       currentCell = '';
//     } else if (char === '\n') {
//       // End of row
//       currentRow.push(currentCell);
//       allRows.push(currentRow);
//       currentCell = '';
//       currentRow = [];
//     } else {
//       // Add character to current cell
//       currentCell += char;
//     }
//   }

//   // Push the last cell and row (if any)
//   if (currentCell || currentRow.length > 0) {
//     currentRow.push(currentCell);
//     allRows.push(currentRow);
//   }

//   // Log each row
//   for (const row of allRows) {
//     console.log(row.join(', ')); // Or console.log(...row) for individual cells
//   }

//   return allRows;
// }

// // Test with the provided CSV string
// const csvData = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26`;
// parseCSV(csvData);




// // // /// // // // / / // // / // //
 // part 2 
function isPrime(num) {
  if (num <= 1) return false;    // Primes must be > 1
  if (num === 2) return true;    // 2 is the only even prime
  if (num % 2 === 0) return false; // Skip even numbers

  // Check divisibility up to √num
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function findNextPrime(n) {
  let candidate = n + 1;
  while (true) {
    if (isPrime(candidate)) {
      console.log(candidate);
      return candidate; // Exit loop once prime is found
    }
    candidate++;
  }
}

// Test Cases
findNextPrime(4);   // Output: 5
findNextPrime(5);   // Output: 7
findNextPrime(9);   // Output: 11
findNextPrime(100); // Output: 101