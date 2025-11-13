import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese un número para mostrar su tabla de multiplicar: ", (entrada) => {
  const numero = parseInt(entrada);

  console.log("Tabla de multiplicar del " + numero + ":");

  for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
  }
  rl.close();
});

