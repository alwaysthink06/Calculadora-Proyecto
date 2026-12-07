let historial = [];

function agregarHistorial(expresion, resultado) {
    historial.unshift({
        expresion: expresion,
        resultado: resultado
    });

    if (historial.length > 10) {
        historial.pop();
    }

    mostrarHistorial();
}

function mostrarHistorial() {
    const lista = document.getElementById("listaHistorial");

    lista.innerHTML = "";

    historial.forEach(function(operacion) {
        const elemento = document.createElement("button");

        elemento.type = "button";
        elemento.textContent = `${operacion.expresion} = ${operacion.resultado}`;

        elemento.addEventListener("click", function() {
            reutilizarOperacion(operacion.expresion);
        });

        lista.appendChild(elemento);
    });
}