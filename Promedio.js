import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let suma = 0;
let contador = 0;
let calificacion = 0;

function pedirCalificacion() {
  rl.question("Ingrese una calificación: ", (entrada) => {
    calificacion = parseFloat(entrada);

    do {
      if (calificacion >= 0) {
        suma = suma + calificacion;
        contador++;
        rl.question("Ingrese una calificación: ", (entrada2) => {
          calificacion = parseFloat(entrada2);
          if (calificacion < 0) {
            if (contador > 0) {
              const promedio = suma / contador;
              console.log("El promedio de las " + contador + " calificaciones es: " + promedio);
            } else {
              console.log("No se ingresaron calificaciones válidas.");
            }
            rl.close();
          } else {
            suma = suma + calificacion;
            contador++;
            pedirCalificacion(); 
          }
        });
      } else {
        if (contador > 0) {
          const promedio = suma / contador;
          console.log("El promedio de las " + contador + " calificaciones es: " + promedio);
        } else {
          console.log("No se ingresaron calificaciones válidas.");
        }
        rl.close();
      }
      return;
    } while (calificacion >= 0);
  });
}

pedirCalificacion();