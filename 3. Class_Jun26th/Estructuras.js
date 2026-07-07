/*Arreglos*/

let nombre = "Ana";
let nombre1 = "Daniel";
let nombre2 = "Santiago"

//Arreglos: Listas ordenadas guardada en una sola variable []
    //En python son litas, en javascript son arrays o arreglos 

let asistentes = ["Juan", "Richard", "Ana", "Karen"]
    console.log("Asistió: " + asistentes);
console.log("------------------------------------------------------");


//indice: Indica la posición de un elemento en la lista
let numeros = [10, 2, 5, 9];
    console.log(numeros[0]); //Imprime el elemento de la posición 0
    console.log(numeros[1]); //Imprime el elemento de la posición 1
console.log("------------------------------------------------------");

let fastFood = ["Pizza", "Gaseosa", "Postre", "Dulces"];
    console.log(fastFood[0]);
    console.log(fastFood[1]);
    console.log(fastFood[2]);
    console.log(fastFood[3]);
    console.log(fastFood[4]); //Como no hay elemento, imprime como undefined
console.log("------------------------------------------------------");

//Modificaciones en los arrays 
let carrito = ["Hamburguer", "Sprite", "Pizza"]; 
    carrito.push("Dessert"); //Agrega al final
    console.log("Carrito con una posición agregada al final: " + carrito);

    carrito.pop(); //Elimina el último elemento
    console.log("Carrito con el último elemento eliminado: " + carrito);

    carrito[0] = "Hot Dog"; //Cambia el elemento de la posición indicada (0)
    console.log("Lista modificada: " + carrito); 

    console.log("Número de elementos en la lista: " + carrito.length);
console.log("------------------------------------------------------");

//Objetos: Conjunto de pares, clave y valor (Equivalente a palabra y definición)
let perfilUser = ["Natalia", 28, "Cartagena", "EPS Famisanar"]; //La lista no especifica el tipo de dato de cada elemento
console.log(perfilUser);
console.log("------------------------------------------------------");

//Objetos: 
perfilUser = {
    Nombre: "Laura",
    Edad: 29,
    Ciudad: "Bogotá D.C", 
    EPS: "EPS Sanitas"
};
console.log(perfilUser); //Imprime todo en una sola línea

//Imprime cada objeto línea por línea especificando la propiedad a imprimir
console.log("Nombre: " + perfilUser.Nombre);
console.log("Edad: " + perfilUser.Edad);
console.log("Ciudad de nacimiento: " + perfilUser.Ciudad);
console.log("EPS: " + perfilUser.EPS);
console.log("------------------------------------------------------");

//Operaciones que se pueden hacer: 
let clientes = {
    Nombre: "Carolina", 
    Edad: 32,
    EPS: "Compensar"
};

clientes.Ciudad = "Cali"; //Agrega una nueva clave 
console.log(clientes); 

clientes.Edad = 40; //Modifica un valor existente
console.log(clientes);

delete clientes.EPS;
console.log(clientes);

console.log("------------------------------------------------------");



