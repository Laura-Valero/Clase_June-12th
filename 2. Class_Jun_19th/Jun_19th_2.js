//Conversión de tipos
const precioTexto = "5"; //String (Por las "")
const precioNumero = Number(precioTexto); //Se cambia el tipo de dato de String a number
const envio = 10; 

console.log("La suma es: ", precioNumero + envio); //Suma los valores
console.log("Las variables concatenadas son: ", precioTexto + envio); //Concatena ya que uno es un string
console.log("--------------------------------------------------------------------------------");


const cantidad = 3; //Number
const mensaje = "Tienes " + String(cantidad) + " tareas"; //De number a string
console.log(mensaje)
console.log("--------------------------------------------------------------------------------");



const precioProducto = "5"; //String (Por las "")
const precioEnvio = 10; 
const total = precioEnvio + precioProducto;
console.log("--------------------------------------------------------------------------------");


console.log(total);

console.log("Concatenar: ", "5" + 2);
console.log("Suma: ", Number(precioProducto) + 2)
console.log("Resta: ", "5" - 2);
console.log("Multiplicación: ", "5" * 2);
console.log("División: ", "5" / 2);
console.log("--------------------------------------------------------------------------------");
