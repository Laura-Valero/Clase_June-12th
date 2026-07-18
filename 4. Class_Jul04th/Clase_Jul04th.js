/*Alcance: Es la zona del programa donde una variable existe 
    Una variable con let o const dentro de un bloque {} solo vive dentro de ese bloque 
      Bloque: Lo que está dentro de las llaves, afuera no se conoce la variable declarada*/ 
      
function calcular (){
  const interno = 10; 
  console.log(interno);
} //Las llaves limitan hasta donde puede conocer la función

/*Error de sintaxis: Código mal escrito o incompleto (Syntax error)*/
/*Error lógico: Código bien escrito pero con resultado equivocado, no avisa*/

const prompt = require("prompt-sync")();
const tareas = [];

//Ejemplo 3: 
while (true) {
  console.log("\n--- GESTOR DE TAREAS ---");
  console.log("1. Agregar tarea");
  console.log("2. Listar tareas");
  console.log("3. Completar tarea");
  console.log("4. Eliminar tarea");
  console.log("5. Salir");

  const opcion = prompt("Elige una opción: ");

  switch (opcion) {   //Switch dentro de un while ya que se entra en un bucle mientras está en el menú

    case "1":
      let titulo = prompt("Ingresa el título de la tarea: ")
      console.log("Elegiste: Agregar");
      if (titulo.trim()===""){ //Trim: Método para eliminar los espacios del inicio y el final
        console.log("El título no puede estar vacío");
        //Trim: Quita los espacios que coloca el usuario que no debería estar
        //Indica que sí o sí hay que agregar un título, sino se sale al break
      break; //Es para evitar que ejecute todos los casos, hace que se ejecute uno a uno 
      }

      const prioridad = prompt("Prioridad (alta/media/baja): ");
      tareas.push({titulo: titulo, prioridad: prioridad, completada: false});
      //Push: Es un método de los arrays que agrega un elemento al final de la lista
        //La lista crece cada vez que lo llamamos
        //False ya que si se está agregando la tarea es porque no se ha completado
      //tareas.agregarTarea(lista, titulo, prioridad);
      console.log("Tarea agregada.");
      break;
          
    case "2": {
      if (tareas.length === 0) {
          console.log("No hay tareas registradas.");
          break;
          //Lenght: Propiedad de los arrays que dice cuantos elementos hay en una lista. Si vale 0, no hay tareas y avisa
          //Lenght: También se usa en el for para saber hasta donde recorrer
          //Length es una propiedad de los arrays, indica cuantos elementos tiene la lista
                //Si vale 0, no hay tareas y avisa
      }

      for (let i = 0; i < tareas.length; i++) {
          const t = tareas[i];
          let estado;
          if (t.completada === true) {
          estado = "[✓]";
          } else {
          estado = "[X]";
          }
          console.log((i + 1) + ". " + estado + " " + t.titulo + " (" + t.prioridad + ")");
      }
      break;
      }
    case "3": {
      const num = Number(prompt("Número de la tarea a completar: "));
      //Number(); convierte texto en un número ya que prompt siempre da texto
        //Si se escribe un valor diferente a un numero, este se vuelve un comentario
      //Transforma el valor a # para poder restar y comparar 
      const indice = num - 1;

      if (indice < 0 || indice >= tareas.length) {
          console.log("Esa tarea no existe.");
          break;
      }

      tareas[indice].completada = true;
      console.log("Tarea completada.");
      break;
      }
    case "4": {
      const num = Number(prompt("Número de la tarea a eliminar: "));
      const indice = num - 1;

      if (indice < 0 || indice >= tareas.length) {
          console.log("Esa tarea no existe.");
          break;
      }
      tareas.splice(indice, 1);
      console.log("Tarea eliminada.");
      break;
      //Splice: Función en la que se reciben dos parámetros 
      /*splice() quita elementos de una posición
        Recibe dos datos: Desde qué posición empezar y cuántos quitar*/
      }
    case "5":
      console.log("Hasta luego.");
      break;
    default:
      console.log("Opción no válida.");
  }

  if (opcion === "5") break;
}

//=== Compara de manera más estricta los dos valores (Tiene en cuenta el tipo de dato) 
// == Comparación pero no es tan estricta (No tiene en cuenta el tipo de dato)


