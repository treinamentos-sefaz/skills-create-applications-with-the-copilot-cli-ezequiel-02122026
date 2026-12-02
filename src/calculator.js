#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *  - addition       (add,      +)  : soma dois números
 *  - subtraction    (subtract, -)  : subtrai o segundo número do primeiro
 *  - multiplication (multiply, x)  : multiplica dois números
 *  - division       (divide,   /)  : divide o primeiro número pelo segundo
 *  - modulo         (modulo,   %)  : resto da divisão do primeiro pelo segundo
 *  - exponentiation (power,    ^)  : base elevada ao expoente
 *  - square root    (sqrt)         : raiz quadrada de um número
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 * Exemplo: node src/calculator.js add 2 3
 * Raiz quadrada (um argumento): node src/calculator.js sqrt 16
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

// Modulo: resto de a / b (divisor zero lança erro)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Exponentiation: base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root: raiz quadrada de n (número negativo lança erro)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply, '*': multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  power, '^': power,
};

// Operações que recebem apenas um número
const unaryOperations = { sqrt: squareRoot };

function main(argv) {
  const [op, rawA, rawB] = argv;
  const a = Number(rawA);
  const b = Number(rawB);
  const isUnary = Object.hasOwn(unaryOperations, op);
  const isBinary = Object.hasOwn(operations, op);
  const validArgs = isUnary
    ? argv.length === 2 && !Number.isNaN(a)
    : isBinary && argv.length === 3 && !Number.isNaN(a) && !Number.isNaN(b);

  if (!validArgs) {
    console.error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>\n' +
      '     node src/calculator.js sqrt <n>'
    );
    process.exit(1);
  }

  try {
    console.log(isUnary ? unaryOperations[op](a) : operations[op](a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
