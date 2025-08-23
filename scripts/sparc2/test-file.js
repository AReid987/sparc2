#!/usr/bin/env node

// Simple test file to verify SPARC2 setup
console.log("Hello, SPARC2!");
console.log("This is a test file to verify the SPARC2 setup.");

// Simple function to test
function add(a, b) {
  return a + b;
}

// Intentional bug: This function doesn't handle edge cases
function divide(a, b) {
  return a / b;
}

console.log("2 + 3 =", add(2, 3));
console.log("10 / 2 =", divide(10, 2));
// This will cause an error: division by zero
console.log("10 / 0 =", divide(10, 0));