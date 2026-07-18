function agregarTarea(lista, titulo, prioridad) {
  lista.push({ titulo: titulo, prioridad: prioridad, completada: false });
}

function completarTarea(lista, indice) {
  if (indice < 0 || indice >= lista.length) return false;
  lista[indice].completada = true;
  return true;
}

function eliminarTarea(lista, indice) {
  if (indice < 0 || indice >= lista.length) return false;
  lista.splice(indice, 1);
  return true;
}

module.exports = { agregarTarea, completarTarea, eliminarTarea };
//module.exports = {}: El archivo que entrega funciones
  //Dentro de las {} se ponen las funciones que se quieren compartir
  //Cualquier cosa que no se anexe se queda privada dentro del archivo