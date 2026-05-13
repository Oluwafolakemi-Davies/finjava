// --- Caesar Cipher Helpers ---
function shiftChar(char, shift) {
  const code = char.charCodeAt(0);

  // Handle Uppercase (A=65, Z=90)
  if (code >= 65 && code <= 90) {
    return String.fromCharCode(((code - 65 + shift) % 26) + 65);
  }
  
  // Handle Lowercase (a=97, z=122)
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(((code - 97 + shift) % 26) + 97);
  }

  return char;
}

// --- Main Exports ---

export function capitalize(string) {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function reverseString(string) {
  return string.split('').reverse().join('');
}

export const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b,
};

export function caesarCipher(string, shift) {
  return string
    .split('')
    .map((char) => shiftChar(char, shift))
    .join('');
}

export function analyzeArray(numbers) {
  const sum = numbers.reduce((total, current) => total + current, 0);
  return {
    average: sum / numbers.length,
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    length: numbers.length,
  };
}