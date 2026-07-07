//Formas de declarar una variable: 
    //Let: Casillero cuyo contenido se puede cambiar después 
    //Cons: Casillero que sellas, no se reemplaza ni se modifica o saca
    
    //Sintaxis: Reglas del lenguage 

//Variables: 
console.log("--VARIABLES--")
let tituloTareaUno = "Comprar papas"; //Camel case
let titulo_tarea_uno = "comprar papas"; //snake case 
const fechaCreacion = "2026-06-19"; //Camel Case

let precio = 5;
const pi = 3.1416;

console.log(tituloTareaUno);
console.log(fechaCreacion);

tituloTareaUno = "Comprar galletas y queso";
console.log(tituloTareaUno);
//Se sobreescribe el valor inicial de la variable let

//fechaCreacion = "2026-06-18"
//console.log(fechaCreacion);
    //Si se intenta modificar el valor inicial de una variable const sale el error "Assignment to constant variable"

const usuarioDevSenior = "LauraM21";
console.log(usuarioDevSenior)
console.log("--------------------------------------------------------------------------------");


//Tipos de datos primitivos 
console.log("--TIPOS DE DATOS PRIMITIVOS--");

    //String: Cadena de caracteres
    let mensaje = "Soy un mensaje";
    console.log("String: ", mensaje);
    //number: Enteros y decimales
    let numero = 4;
    let otroNumero = 10.5;
    console.log("Number: ", numero);
    console.log("Number: ", otroNumero);
    //Boolean: V o F (Minúsculas)
    let esValido = false; 
    console.log("Boolean: ",esValido);
    //Undefined: Lo imprime JavaScript cuando algo quedó sin llenar
    let descripcion; 
    console.log("Undefined: ", descripcion);
    //Null: Lo coloca el programador apropósito
    let descripcionNull = null; 
    console.log("Null: ", descripcionNull);
    //Bigint: Numeros gigantes enteros (Poco usado)
    const poblacionMundial = 8100000000n;
    console.log("Bigint: ", poblacionMundial);
    //Symbol: Identificadores únicos e inmutables (Poco usado)

    console.log("--------------------------------------------------------------------------------");

//Operadores 
console.log("--OPERADORES LÓGICOS--");
    //Aritméticos: + - * / 
    let num1 = 10; 
    let num2 = 5;
    console.log("Operadores aritméticos:");
    console.log("Suma: ", (num1 + num2));
    console.log("Resta: ", (num1 - num2));
    console.log("Multiplicación: ", (num1 * num2));
    console.log("División: ", (num1 / num2));

    //Relacionales: 
    console.log("Operadores relacionales:");
    const prioridadA = 5;
    const prioridadB = 3;
    
    console.log(prioridadA > prioridadB);  
    console.log(prioridadA < prioridadB);  
    console.log(prioridadA === prioridadB);
    
    //Lógicos: 
    console.log("Operadores lógicos:")
    const prioridadAlta = true; 
    const completada = false; 

    console.log(prioridadA && !completada);
    //! Niega
    // En este caso daría true y true ya que niega el valor de completada (False)
    console.log(prioridadAlta || ! completada);
    console.log("--------------------------------------------------------------------------------");


