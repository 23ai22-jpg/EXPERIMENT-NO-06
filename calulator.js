// calculator.js

const args = process.argv.slice(2);

if (args.length !== 3) {
  console.log("Usage: node calculator.js <operation> <num1> <num2>");
  console.log("Example: node calculator.js add 5 10");
  process.exit(1);
}

const operation = args[0];
const num1 = parseFloat(args[1]);
const num2 = parseFloat(args[2]);

if (isNaN(num1) || isNaN(num2)) {
  console.log("Please enter valid numbers.");
  process.exit(1);
}

let result;

switch (operation.toLowerCase()) {
  case 'add':
    result = num1 + num2;
    break;
  case 'subtract':
    result = num1 - num2;
    break;
  case 'multiply':
    result = num1 * num2;
    break;
  case 'divide':
    if (num2 === 0) {
      console.log(" Cannot divide by zero.");
      process.exit(1);
    }
    result = num1 / num2;
    break;
  default:
    console.log(" Invalid operation. Use add, subtract, multiply, or divide.");
    process.exit(1);
}

console.log(`Result: ${result}`);
