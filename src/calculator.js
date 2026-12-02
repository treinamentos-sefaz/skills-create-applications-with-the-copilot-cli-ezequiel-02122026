#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *  - addition       (add,      +)  : soma dois números
 *  - subtraction    (subtract, -)  : subtrai o segundo número do primeiro
 *  - multiplication (multiply, x)  : multiplica dois números
 *  - division       (divide,   /)  : divide o primeiro número pelo segundo
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 * Exemplo: node src/calculator.js add 2 3
 */

// Addition: a + b
function add(a, b) {
  return a + b;
}

// Subtraction: a - b
function subtract(a, b) {
  return a - b;
}

// Multiplication: a * b
function multiply(a, b) {
  return a * b;
}

// Division: a / b (divisão por zero lança erro)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply, '*': multiply,
  divide, '/': divide,
};

function main(argv) {
  const [op, rawA, rawB] = argv;
  const a = Number(rawA);
  const b = Number(rawB);

  if (!operations[op] || argv.length !== 3 || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>');
    process.exit(1);
  }

  try {
    console.log(operations[op](a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide };
