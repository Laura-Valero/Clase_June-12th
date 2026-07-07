/*Ciclo: Repite un bloque de código mientras se cumple una condición*/
/*For:
    Sintaxis base: for(inicio, condición de cierre del ciclo, como avanza = inremento/decremento)
    Se sabe cuando inicia y cuando termina*/


console.log("--Imprimiendo ciclo sin i+1--");
for(let i = 0; i < 3; i++){
    console.log("Vuelta número " + (i))
}
console.log("------------------------------------------------------");
//i++: Es para que recorra el for 1 a 1 (Ir a la siguiente posición en incremento)

console.log("--Imprimiendo ciclo con i+1--");
for(i = 0; i < 3; i++){
    console.log("Vuelta número " + (i+1))
}
console.log("------------------------------------------------------");

console.log("--Cuenta 1 a 10--");
for(i = 0; i < 10; i++){
    console.log("Vuelta número " + (i+1))
}
console.log("------------------------------------------------------");

console.log("--Cuenta 10 a 1--");
for(i = 10; i >= 1; i--){
    console.log("Vuelta número " + (i))
}
console.log("------------------------------------------------------");
//i--: Para que recorra la posición en decremento, en cada vuelta i disminuye en 1

/*for of
    Para recorrer una lista de cosas (Array), esta se escribe entre corchetes*/

let tareas = ["Pagar facturas", "Regar las plantas", "Alimentar al gato"]; //Array
for(let tarea of tareas){
    console.log("Tarea: " + tarea)
}
console.log("------------------------------------------------------");

tareas = [
    {titulo: "Pagar factura", prioridad: 5}, 
    {titulo: "Regar plantas", prioridad: 2}, 
    {titulo: "Alimentar al perro", prioridad: 4},
    {titulo: "Lavar la ropa", prioridad: 3}
];

for(let tarea of tareas){
    if(tarea.prioridad >3){
        console.log(tarea.titulo + "-> ¡Urgente!");
    }else{
        console.log(tarea.titulo + "-> Normal")
    }
}
console.log("------------------------------------------------------");

