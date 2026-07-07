const prompt = require("prompt-sync")();
//const nombre = "Laura";
const nombre = prompt("What's your name?")
console.log("Hello" + nombre + "Welcome to your task manager!");

//While: Bloque que se repite mientras la condición ea verdadera 
//Ejemplo 1: 
let numero = 1;
while (numero <= 5){
    console.log("Numero: " + numero);
    numero = numero + 1; 
}
console.log("El ciclo terminó");

//Ejemplo 2:
while (true){
    const texto = prompt ("Escribe algo (o salir): ");

    if (texto === "salir"){
        console.log("Programa terminado");
        break;
    }
}