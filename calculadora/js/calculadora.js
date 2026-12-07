
function calcular(expresion) {
    const tokens = [];
    let texto = expresion.trim();

    if (texto.length === 0) {
        throw new Error("Expresión inválida");
    }

    while (texto.length > 0) {
        const coincidencia = texto.match(/^\s*(?:(\d+(?:\.\d*)?|\.\d+)|([a-zA-Z]+)|([+\-*/^()%!]))/);

        if (!coincidencia) {
            throw new Error("Expresión inválida");
        }

        if (coincidencia[1] !== undefined) {
            tokens.push(Number(coincidencia[1]));
        } else if (coincidencia[2] !== undefined) {
            tokens.push(coincidencia[2]);
        } else {
            tokens.push(coincidencia[3]);
        }

        texto = texto.slice(coincidencia[0].length);
    }

    for (let i = 1; i < tokens.length; i++) {
        if (
            ["+", "-"].includes(tokens[i]) &&
            ["+", "-"].includes(tokens[i - 1])
        ) {
            throw new Error("Expresión inválida");
        }
    }

    let posicion = 0;

    function expresionMatematica() {
        let resultado = termino();

        while (tokens[posicion] === "+" || tokens[posicion] === "-") {
            const operador = tokens[posicion++];
            const siguiente = termino();

            if (operador === "+") {
                resultado += siguiente;
            } else {
                resultado -= siguiente;
            }
        }

        return resultado;
    }

    function termino() {
        let resultado = unario();

        while (tokens[posicion] === "*" || tokens[posicion] === "/") {
            const operador = tokens[posicion++];
            const siguiente = unario();

            if (operador === "*") {
                resultado *= siguiente;
            } else {
                if (siguiente === 0) {
                    throw new Error("División entre cero");
                }

                resultado /= siguiente;
            }
        }

        return resultado;
    }

    function unario() {
        if (tokens[posicion] === "+") {
            posicion++;
            return unario();
        }

        if (tokens[posicion] === "-") {
            posicion++;
            return -unario();
        }

        return potencia();
    }

    function potencia() {
        let resultado = postfix();

        if (tokens[posicion] === "^") {
            posicion++;
            resultado = Math.pow(resultado, unario());
        }

        return resultado;
    }

    function postfix() {
        let resultado = primario();

        while (tokens[posicion] === "!" || tokens[posicion] === "%") {
            const operador = tokens[posicion++];

            if (operador === "!") {
                if (!Number.isInteger(resultado) || resultado < 0 || resultado > 170) {
                    throw new Error("Fuera de dominio");
                }

                let factorial = 1;

                for (let i = 2; i <= resultado; i++) {
                    factorial *= i;
                }

                resultado = factorial;
            } else {
                resultado /= 100;
            }
        }

        return resultado;
    }

    function primario() {
        const token = tokens[posicion++];

        if (typeof token === "number") {
            return token;
        }

        if (token === "(") {
            const resultado = expresionMatematica();

            if (tokens[posicion++] !== ")") {
                throw new Error("Expresión inválida");
            }

            return resultado;
        }

        if (typeof token === "string") {
            const funciones = ["sin", "cos", "tan", "ln", "log", "sqrt", "abs"];

            if (funciones.includes(token) && tokens[posicion] === "(") {
                posicion++;

                const valor = expresionMatematica();

                if (tokens[posicion++] !== ")") {
                    throw new Error("Expresión inválida");
                }

                return aplicarFuncion(token, valor);
            }
        }

        throw new Error("Expresión inválida");
    }

    function aplicarFuncion(funcion, valor) {
        switch (funcion) {
            case "sin":
                return Math.sin(valor * Math.PI / 180);

            case "cos":
                return Math.cos(valor * Math.PI / 180);

            case "tan":
                if (Math.abs(Math.cos(valor * Math.PI / 180)) < 1e-10) {
                    throw new Error("Indefinido");
                }

                return Math.tan(valor * Math.PI / 180);

            case "ln":
                if (valor <= 0) {
                    throw new Error("Fuera de dominio");
                }

                return Math.log(valor);

            case "log":
                if (valor <= 0) {
                    throw new Error("Fuera de dominio");
                }

                return Math.log10(valor);

            case "sqrt":
                if (valor < 0) {
                    throw new Error("Fuera de dominio");
                }

                return Math.sqrt(valor);

            case "abs":
                return Math.abs(valor);
        }
    }

    const resultado = expresionMatematica();

    if (posicion !== tokens.length || !Number.isFinite(resultado)) {
        throw new Error("Expresión inválida");
    }

    return Number(resultado.toPrecision(10));
}
