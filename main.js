//funciones de un semaforo

import readline from 'readline';
import { arrayBuffer } from 'stream/consumers';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Elige el color de semafor", (color)=>{
     switch (color){
         case 'rojo':
             console.log("Eligio el semaforo color rojo")
             break;
         case 'amarillo':
             console.log("Eligio el semaforo amarillo")
             break;
         case 'verde':
             console.log("Eligio el semaforo verde")
             break;
        
         default:
             console.log("Error, El color no existe")
             break;
     }
     rl.close();
 })



 let rutaBuses = ["90B", "90F", "90R", "90A"]
 for(let i = 0; i < rutaBuses.length; i++){
     console.log("Ruta :", rutaBuses[i])
     console.log("Item", i)
    
 }

 //contador
 rl.question("Ingrese hasta que numero quiere llegar el contador",(n)=>{
     let toNum = parseInt(n)
     //modificar  para mostrar solo numeros pares
     for(let i = 0; i <= toNum;i++){
         if(i % 2 === 0){
             console.log(i)
         }
         rl.close();
     }
 })

 const nombres = ["ken ", "requeno ", "chepe", "sietillo", "ortiz", "stan"]
 //el que salga primero se gana una expulsion
     let arrayRandom = [];
     for(let i = 0; i < nombres.length ; i++){

     arrayRandom.push(nombres[Math.floor(Math.random() * nombres.length)])
     console.log(arrayRandom[i])
 }
 console.log(arrayRandom);

//for of
for (let nombre of nombres){
    console.log('un saludo para-', nombre)
}
//
let student = {
    nombre: "ken mej",
    edad: 19,
    carrera: "software",
    promedio: 10
}
for (const propiedad in student){
    console.log(`${propiedad}: ${student[propiedad]}`)
}

