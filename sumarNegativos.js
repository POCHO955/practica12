import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


let suma = 0;

function pedirNumero() {
  rl.question("Ingrese un número (negativo para terminar): ", (entrada) => {
    let numero = parseFloat(entrada);

    while (numero >= 0) {
      suma = suma + numero;
      rl.question("Ingrese un número (negativo para terminar): ", (entrada2) => {
        numero = parseFloat(entrada2);

        if (numero < 0) {
          console.log("La suma total de los números ingresados es: " + suma);
          rl.close();
        } else {
          suma = suma + numero;
          pedirNumero(); 
        }
      });
      return; 
    }

    console.log("La suma total de los números ingresados es: " + suma);
    rl.close();
  });
}

pedirNumero();