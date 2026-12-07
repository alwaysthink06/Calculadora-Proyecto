
const teclado = document.getElementById("teclado");
const expresion = document.getElementById("expresion");
const resultado = document.getElementById("resultado");

let expresionActual = "";

console.log("Juan Diego Garcia Perez");

teclado.addEventListener("click", function(evento) {
    const boton = evento.target.closest("button");

    if (!boton) return;

    const valor = boton.dataset.valor;
    const accion = boton.dataset.accion;

    if (accion === "igual") {
        try {
            const matricula = "13567";
            const nombre = "Juan Diego Garcia Perez";

            if (expresionActual === matricula) {
                resultado.textContent = nombre;
                return;
            }

            const respuesta = calcular(expresionActual);

            resultado.textContent = respuesta;
            agregarHistorial(expresionActual, respuesta);

        } catch (error) {
            resultado.textContent = error.message;
        }

        return;
    }

    if (valor !== undefined) {
        expresionActual += valor;
    }

    if (accion === "retroceso") {
        const funciones = ["sin(", "cos(", "tan(", "sqrt(", "log(", "ln(", "abs("];
        const funcion = funciones.find(f => expresionActual.endsWith(f));

        if (funcion) {
            expresionActual = expresionActual.slice(0, -funcion.length);
        } else {
            expresionActual = expresionActual.slice(0, -1);
        }
    }

    if (accion === "limpiar") {
        expresionActual = "";
        resultado.textContent = "0";
    }

    if (accion === "todo") {
        expresionActual = "";
        resultado.textContent = "0";
    }

    expresion.textContent = expresionActual;
});

function reutilizarOperacion(operacion) {
    expresionActual = operacion;
    expresion.textContent = expresionActual;
    resultado.textContent = "0";
}
