const prompt = require("prompt-sync")();
const nombre = prompt("What's your name?")
console.log("Hello" + nombre + "Welcome to your task manager!");

//While: Bloque que se repite mientras la condición sea verdadera 
//Ejemplo 1: 
let numero = 1;
while (numero <= 5){
    console.log(" While - Number: " + numero);
    numero = numero + 1; //Si no se le agrega esta línea, se vuelve un bucle infinito
}
console.log("The cycle is over");

//Ejemplo 2:
while (true){
    const texto = prompt ("Escribe algo (o salir): ").toLowerCase();
    //toLowerCase(): Convierte todo lo que ingrese en minúscula

    if (texto === "salir"){
        console.log("Programa terminado");
        break;
        //Hasta donde encuentra break es donde se sale, el break fuerza la salida del bucle 
    }
}