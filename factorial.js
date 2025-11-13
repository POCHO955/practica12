import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese un número entero no negativo: ", (entrada) => {
  const N = parseInt(entrada);
  let factorial = 1;

  for (let i = 1; i <= N; i++) {
    factorial = factorial * i;
  }

  console.log("El factorial de " + N + " es: " + factorial);
  rl.close();
});