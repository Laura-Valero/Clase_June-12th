
const prompt = require("prompt-sync")();


//Ejemplo 3: 
while (true) {
  console.log("\n--- GESTOR DE TAREAS ---");
  console.log("1. Agregar tarea");
  console.log("2. Listar tareas");
  console.log("3. Completar tarea");
  console.log("4. Eliminar tarea");
  console.log("5. Salir");

  const opcion = prompt("Elige una opción: ");

  switch (opcion) {
    case "1":
      console.log("Elegiste: Agregar");
      if (titulo.trim()===""){
        console.log("El título no puede estar vacío");
        //Trim: Quita los espacios que coloca el usuario que no debería estar
      break; //Es para evitar que ejecute todos los casos, hace que se ejecute uno a uno 
      }
    case "2": {
        if (tareas.length === 0) {
            console.log("No hay tareas registradas.");
            break;
            //Lenght: Propiedad de los arrays que dice cuantos elementos hay en una lista. Si vale 0, no hay tareas y avisa
            //Lenght: También se usa en el for para saber hasta donde recorrer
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


