import { 
  capitalize, 
  reverseString, 
  calculator, 
  caesarCipher, 
  analyzeArray 
} from './index';

// 1. Capitalize Tests
test('capitalize: handles basic strings', () => {
  expect(capitalize('hello')).toBe('Hello');
});

// 2. Reverse String Tests
test('reverseString: flips the word', () => {
  expect(reverseString('apple')).toBe('elppa');
});

// 3. Calculator Tests
describe('calculator', () => {
  test('adds numbers', () => {
    expect(calculator.add(2, 2)).toBe(4);
  });
  test('subtracts numbers', () => {
    expect(calculator.subtract(10, 5)).toBe(5);
  });
  test('multiplies numbers', () => {
    expect(calculator.multiply(3, 4)).toBe(12);
  });
  test('divides numbers', () => {
    expect(calculator.divide(10, 2)).toBe(5);
  });
});

// 4. Caesar Cipher Tests
describe('caesarCipher', () => {
  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });
  test('preserves case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });
  test('ignores punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });
});

// 5. Analyze Array Tests
test('analyzeArray: returns correct statistics object', () => {
  const result = analyzeArray([1, 8, 3, 4, 2, 6]);
  expect(result).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});