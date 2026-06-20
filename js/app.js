// ============================================================
//  WeatherNow — app.js
//  M5L3 · JavaScript Bootcamp
// ============================================================
//  INSTRUCCIONES:
//  → Este es el único archivo que debes editar.
//  → config.js y ui.js ya están listos — no los toques.
//  → Las funciones mostrarCargando(), mostrarClima(),
//    mostrarError() y limpiarUI() ya existen en ui.js.
//    Solo tienes que llamarlas en el momento correcto.
// ============================================================


// ─────────────────────────────────────────────────────────────
//  🎫 TICKET 1 — Completa fetchClima(ciudad)
//
//  La URL ya está armada y mostrarCargando() ya se llama.
//  Tu trabajo: encadenar los .then() y el .catch()
//  para que los datos lleguen a pantalla.
// ─────────────────────────────────────────────────────────────

function fetchClima(ciudad) {

    let url = BASE_URL + "?q=" + encodeURIComponent(ciudad) + "&appid=" + API_KEY + "&units=metric&lang=es";

    // Avisamos que la petición está en camino — ya está lista ✅
    mostrarCargando();

    fetch(url)

        // Paso 1 — La respuesta llegó, pero aún no tenemos los datos.
        // Aquí solo sabemos si el servidor respondió bien o mal.
        .then(function(response) {

            // Verificamos si la respuesta fue exitosa
            if (!response.ok) {
                throw new Error("Ciudad no encontrada");
            }

            // Si llegó bien, convertimos la respuesta a JSON
            return response.json();

        })

        // Paso 2 — Los datos ya están convertidos y listos para usar.
        .then(function(data) {

            // Llamamos a mostrarClima() con los datos
            mostrarClima(data);

        })

        // Paso 3 — Si algo salió mal en cualquiera de los pasos anteriores,
        // el error llega aquí automáticamente.
        .catch(function(error) {

            // Llamamos a mostrarError() con el mensaje del error
            mostrarError(error.message);

        });
}


// ─────────────────────────────────────────────────────────────
//  🎫 TICKET 2 — Conecta el formulario
//
//  El event listener ya existe. Completa el interior
//  siguiendo los pasos indicados.
// ─────────────────────────────────────────────────────────────

let formulario = document.getElementById("form-busqueda");

formulario.addEventListener("submit", function(evento) {

    // Detenemos el comportamiento por defecto del formulario
    evento.preventDefault();

    // Leemos el valor del input
    let inputCiudad = document.getElementById("input-ciudad");
    let ciudad = inputCiudad.value.trim();

    // Validamos que la ciudad no esté vacía (BONUS)
    if (ciudad === "") {
        mostrarError("Escribe una ciudad para buscar.");
        return;
    }

    // Si la ciudad es válida, limpiamos la UI y buscamos el clima
    limpiarUI();
    fetchClima(ciudad);

});


// ════════════════════════════════════════════════════════════
//  🔥 BONUS — Validar input vacío
//
//  El formulario no debería hacer ningún fetch si el usuario
//  escribe solo espacios. Mejora la condición del Ticket 2:
//
//  · Usa .trim() en el valor del input antes de guardarlo
//  · Si después del trim el string sigue vacío,
//    llama a mostrarError("Escribe una ciudad para buscar.")
//    en lugar de hacer el fetch
//
//  Pista: "   ".trim() === "" → true
// ════════════════════════════════════════════════════════════
