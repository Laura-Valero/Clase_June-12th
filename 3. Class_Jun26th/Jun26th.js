/*Condicional: Evalúa una expresión qie da true o false y ejecuta un bloqe de codigo solo si el resultado es true 
    //La condición se evalúa  la acción ourre solo si se cumple 

    //If: Evalúa lo que está entre paréntesis: Si es true, corre lo de las llaves. Si es false, lo salta

//Sintaxis: Reglas del lenguaje
    //Básica de un if básico: 
            //if (condicion){
            //Bloque de acción 
            //}
        *if también se conocen como bifurcaciones
        else: Sino*/
        /*Else if: If con niveles*/

/*JavaScript revisa las condiciones de arriba hacia abajo y se queda con la primera que sea true (Jerarquía)*/

let saldo = 100;
let retiro = 150;

if (retiro <= saldo) {
  console.log("Retiro aprobado");
} else {
  console.log("Sin fondos");
}

saldo = 200;
retiro = 120;

if (retiro <= saldo) {
  console.log("Retiro aprobado");
} else {
  console.log("Sin fondos");
}
console.log("------------------------------------------------------");

let prioridad = 5; 
if (prioridad > 3){
    console.log("¡Esta tarea es urgente!")
} else {
    console.log("¡Esta tarea no es urgente!")
}

prioridad = 4;
if (prioridad >= 5){
    console.log("Tarea crítica")
} else if (prioridad >= 3){
    console.log("Tarea de alta prioridad")
} else {
    console.log("Tarea de baja prioridad")
}

prioridad = 1;
if (prioridad >= 5){
    console.log("Tarea crítica")
} else if (prioridad >= 3){
    console.log("Tarea de alta prioridad")
} else {
    console.log("Tarea de baja prioridad")

}
console.log("------------------------------------------------------");


let edad = 17;

if (edad >= 18) {
  console.log("Acceso permitido");
} else {
  console.log("Acceso denegado");
}

edad = 20;

if (edad >= 18) {
  console.log("Acceso permitido");
} else {
  console.log("Acceso denegado");
}
console.log("------------------------------------------------------");   


//Si se coloca un solo valor en un if sin comparar: Para preguntar "¿este dato existe / tiene contenido?" sin escribir comparaciones largas.
  /*Cuando Javascript evalua un valor como condición, lo convierte a true o false
  **A los false se les dice falsy y al resto truthy*/ 

  /*Solo estos datos son falsy: False, 0, "" (Texto vacío sin espacios), null, undefined y NaN*/
  /*Lo demás es truthy*/
    //**Si se pone un espacio entre las comillas, ya cuenta como texto y no como un espacio vacío */


if ("0")  console.log("0: Falsy");   // entra: "0" es texto, no vacío
if ([])   console.log("Array vacío: Truthy");   // entra: un array vacío es truthy
if (" ")  console.log("Título vacío: Falsy");   // entra: un espacio es texto no vacío
console.log("------------------------------------------------------");

const titulo = "";
if (titulo){
    console.log("La tarea tiene un título")
} else {
  console.log("Falta el título") //Entra aquí (Resultado es false)
}
console.log("------------------------------------------------------");
