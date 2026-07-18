/*Para que se pueda captar información del usuario por la terminal: 
El package.json es el archivo principal de un proyecto de Node.js. Contiene la información del proyecto y le dice a npm qué dependencias usar y cómo ejecutar el proyecto.  
Para leer lo que el usuario escribe en la terminal externa  al pregutarle algo se usa el paquete prompt-sync 
  npm init -y : Gestor de paquetes para Javascript y js  
  
¿Qué hace npm init -y? Crea automáticamente un archivo package.json con valores predeterminados 

Luego se instala el npm install prompt-sync 
  Es la herramienta que deja leer lo que el usuario escribe en la terminal y aparece una copia del package.json y una carpeta que se llama node_modules*/

const colors = require("colors");

colors.setTheme({
  rainbow: 'rainbow', 
  input:'grey',
  verbose: 'cyan', 
  prompt: 'grey',
  info: 'green',
  data: 'grey',
  help: 'magenta',
  warn: 'yellow',
  debug: 'blue',
  error: 'red'
})

const prompt = require("prompt-sync")(); //Para usar la herramienta prompt, se guarda en una constante y se llama al usarse
//Los 2 parentesis en require: El primero trae la herramienta  el segundo la activa para poder usarla

const nombre = prompt("What is your name?".info);
console.log("Hola ".info + nombre.info + " Welcome to your task manager!".info);

const tareas = require("./tareas.js"); //Trae lo de estos archivos
const interfaz = require("./interfaz.js"); //Trae lo de estos archivos

const lista = []; //Declaramos un array, una variable dinámica
//Acá las tareas van a empezar a guardarse 

while (true) {
  console.log("--Task manager--");
  interfaz.mostrarMenu();
  const opcion = prompt("Elige una opción: ");

  switch (opcion) {
    case "1": {
      const titulo = prompt("Título: ");
      if (titulo.trim() === "") { //Trim: Método para eliminar los espacios del inicio y el final
        console.log("El título no puede estar vacío.");
        //Indica que sí o sí hay que agregar un título, sino se sale al break
        break;
      }
      const prioridad = prompt("Prioridad (Alta/Media/Baja): ");
      tareas.agregarTarea(lista, titulo, prioridad); //En lugar de push, se llama a la función que se encarga de hacer esto
      console.log("Tarea agregada.");
      break;
    }

    case "2":
      interfaz.mostrarTareas(lista);
      break; //Obligatorio para aislar cada opción. 
        //Sin él, el programa sigue ejecutando los siguientes cases aunque no coincidan (efecto cascada o fall-through)
          //Error logico clásico: El menú haría cosas de más
      
    case "3": {
      const num = Number(prompt("Número de la tarea a completar: "));
      const completada = tareas.completarTarea(lista, num - 1);
      //num - 1: Para ajustar a la posición del array ya que esta empieza desde cero
      if (completada === true) {
        console.log("Tarea completada.");
      } else {
        console.log("Esa tarea no existe.");
      }
        break;
    }

    case "4": {
      const num = Number(prompt("Número de la tarea a eliminar: "));
      const eliminada = tareas.eliminarTarea(lista, num - 1);
      if (eliminada === true) {
        console.log("Tarea eliminada.");
      } else {
        console.log("Esa tarea no existe.");
      }
      break;
    }

    case "5":
      console.log("Hasta luego.");
      break;

    default: //Maneja los errores lógicos. En vez de dejar al programa confundido, ejecuta lo que se indique en default
      console.log("Opción no válida.");
  }
  //Switch dentro de un while ya que se entra en un bucle mientras está en el menú

  if (opcion === "5") break;
  //=== Comparación estricta: Tiene en cuenta el tipo de dato
  //== Comparación : No tiene en cuenta el tipo de dato
}