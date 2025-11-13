import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


let contador = 1;
let pares = 0;
let impares = 0;

function pedirNumero() {
  rl.question("Ingrese el número " + contador + ": ", (entrada) => {
    const numero = parseInt(entrada);

    if (numero % 2 === 0) {
      pares++;
    } else {
      impares++;
    }

    contador++;

    while (contador <= 10) {
     pedirNumero();
      return;
     }

    console.log("Cantidad de números pares: " + pares);
    console.log("Cantidad de números impares: " + impares);
    rl.close();
  });
}

pedirNumero();
