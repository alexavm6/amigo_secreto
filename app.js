// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Declara una variable de tipo array para almacenar los nombres de los amigos.
let amigos = [];

/**
 * Agrega un nombre a la lista de amigos.
 * Valida que el campo de entrada no esté vacío y que el nombre no esté duplicado.
 * Actualiza la lista en pantalla y limpia el campo de texto.
 */
function agregarAmigo() {
  const inputNombre = document.getElementById("amigo");
  const nombre = inputNombre.value.trim(); // Usamos trim() para eliminar espacios en blanco

  // 1. Validar la entrada
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return; // Detiene la función si el campo está vacío
  }

  // Extra: Validar si el nombre ya fue agregado
  if (amigos.includes(nombre)) {
    alert("Este nombre ya ha sido agregado. Intenta con otro.");
    inputNombre.value = ""; // Limpia el campo para comodidad del usuario
    return;
  }

  // 2. Actualizar el array de amigos
  amigos.push(nombre);

  // 3. Actualizar la lista visible en el HTML
  actualizarLista();

  // 4. Limpiar el campo de entrada
  inputNombre.value = "";
  inputNombre.focus(); // Devuelve el foco al input para agregar otro nombre fácilmente
}

/**
 * Actualiza la lista de amigos que se muestra en la pantalla.
 * Limpia la lista actual y la vuelve a generar desde el array 'amigos'.
 */
function actualizarLista() {
  const lista = document.getElementById("listaAmigos");

  // Limpiar la lista existente para evitar duplicados
  lista.innerHTML = "";

  // Iterar sobre el arreglo para agregar cada nombre a la lista
  for (let i = 0; i < amigos.length; i++) {
    const item = document.createElement("li"); // Crea un elemento <li>
    item.textContent = amigos[i]; // Le asigna el nombre del amigo
    lista.appendChild(item); // Agrega el <li> a la lista <ul>
  }
}

/**
 * Realiza el sorteo del amigo secreto.
 * Selecciona un nombre aleatorio de la lista y lo muestra en pantalla.
 */
function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  // 1. Validar que haya suficientes amigos para el sorteo
  if (amigos.length < 2) {
    alert("Debes agregar al menos dos amigos para realizar el sorteo.");
    return;
  }

  // 2. Generar un índice aleatorio
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);

  // 3. Obtener el nombre sorteado
  const amigoSorteado = amigos[indiceAleatorio];

  // 4. Mostrar el resultado
  resultado.innerHTML = `¡El amigo secreto es: <strong>${amigoSorteado}</strong>!`;
}
