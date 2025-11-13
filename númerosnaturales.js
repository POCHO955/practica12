import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese un número entero positivo N: ", (entrada) => {
  const N = parseInt(entrada);

  let sumaFor = 0;
  for (let i = 1; i <= N; i++) {
    sumaFor = sumaFor + i;
  }

  console.log("La suma del 1 al " + N + " es: " + sumaFor);

  let sumaWhile = 0;
  let i = 1;
  while (i <= N) {
    sumaWhile = sumaWhile + i;
    i++;
  }

  console.log("La suma del 1 al " + N + " es: " + sumaWhile);

  rl.close();
});
