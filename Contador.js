import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese un número entero positivo N: ", (entrada) => {
  const N = parseInt(entrada);

  console.log("Números desde " + N + " hasta 1:");
  for (let i = N; i >= 1; i--) {
    console.log(i);
  }

  console.log("Números desde " + N + " hasta 1:");
  let i = N;
  while (i >= 1) {
    console.log(i);
    i--;
  }

  rl.close();
});