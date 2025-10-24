
function analyzeNumbers(numbers) {
  // Separate even and odd numbers
  const evenNumbers = [];
  const oddNumbers = [];
  
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evenNumbers.push(numbers[i]);
    } else {
      oddNumbers.push(numbers[i]);
    }
  }
  
  // Sort arrays
  evenNumbers.sort((a, b) => a - b);
  oddNumbers.sort((a, b) => b - a);
  
  // Calculate averages
  let evenSum = 0;
  for (let i = 0; i < evenNumbers.length; i++) {
    evenSum = evenSum + evenNumbers[i];
  }
  const evenAverage = evenNumbers.length > 0 ? evenSum / evenNumbers.length : 0;
  
  let oddSum = 0;
  for (let i = 0; i < oddNumbers.length; i++) {
    oddSum = oddSum + oddNumbers[i];
  }
  const oddAverage = oddNumbers.length > 0 ? oddSum / oddNumbers.length : 0;
  
  return {
    evenNumbers: evenNumbers,
    oddNumbers: oddNumbers,
    evenAverage: evenAverage,
    oddAverage: oddAverage
  };
}


const result = analyzeNumbers([9, 3, 5, 2, 8, 10, 1, 4, 7]);
console.log('Even numbers:', result.evenNumbers);
console.log('Odd numbers:', result.oddNumbers);
console.log('Even average:', result.evenAverage);
console.log('Odd average:', result.oddAverage);