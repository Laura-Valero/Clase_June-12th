//Funciones: Es un bloque de código con nombre que se define una vez y se ejecuta las veces necesarias
    //Puede recibir datos (parámetros) y devolver un resultado (retorno)
    //Deinirla no la ejecuta, hay que llamarla por su nombre
    /*Sintaxis: 
        function + nombreFuncion(){
        }*/

function saludar(){ 
    console.log("Hello! Welcome to your task manager");
}
saludar(); //Se llama: Esto ejecuta la función y así se usa sin reescribirla
saludar(); //Definimos una vez y ejecutamos dos

//Parámetros: Darle datos de entrada a la función 

function greet(name){ //Name funciona como un parámetro 
    console.log("Hello " + name); //Se debe llamar la función con el parámetro
}
console.log("------------------------------------------------------");


greet("Laura"); //Argumento de la función: EL valor que se le da al parámetro. Ej: Laura a Name

//Con return: Que devuelvan un resultado 
    /*console.log() solo muestra en pantalla pero no se guarda el valor que imprime ni se puede usar directamente
    Return: Cuando necesitamos que la función entregue un valor para seguir usándolo*/

console.log("--Aquí empieza return--");
console.log("--función clasificar--");

function clasificar(prioridad){
    if(prioridad > 3){
        return "¡Urgente!";
    } else {
        return "Normal";
    }
}

clasificar(3);
const resultado = clasificar(5); //Se guardó el llamado de la función en una variable
console.log(resultado) //Para ver el resultado 
console.log("------------------------------------------------------");

/*¿Qué crees que devuelve una función que no tiene return?
    Devuelve undefined — ese valor que significa 'vacío, sin asignar'. 
    No da error: simplemente no entrega nada útil. 
    Si una función debe darnos un resultado, necesita su return.*/

console.log("--función construirEtiqueta--");
    function construirEtiqueta(titulo, prioridad){ //Puede recibir más de un parámetro
        const nivel = clasificar(prioridad); //Usa el return de clasificar
        //La función de conStruirEtiqueta está usando a la función de clasificar
        return titulo + " [" + nivel + "]";
    }

    console.log(construirEtiqueta("Pagar factura", 5)); //(titulo, prioridad)
    console.log(construirEtiqueta("Regar plantas", 2)); //(titulo, prioridad)
console.log("------------------------------------------------------");

/*Principios básicos de código limpio: Separar responsabilidades (Funciones ayudan a esto)*/