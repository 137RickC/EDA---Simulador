/*==================================================
                PILA (STACK)
===================================================*/

// Arreglo que representa la pila
let pila = [];

/*==================================================
                INSERTAR (PUSH)
===================================================*/

function pushPila() {

    let valor = obtenerNumero("valorPila");

    if (valor === null) return;

    pila.push(valor);

    dibujarPila();

    mostrarMensaje(
        "explicacionPila",
        "<b>Operación:</b> PUSH (" + valor + ")<br>" +
        "El elemento fue insertado en la parte superior de la pila.<br>" +
        "La pila trabaja con el principio <b>LIFO (Last In First Out)</b>."
    );

    limpiarInput("valorPila");
}

/*==================================================
                ELIMINAR (POP)
===================================================*/

function popPila() {

    if (pila.length == 0) {

        mostrarMensaje(
            "explicacionPila",
            "<b>Error:</b> La pila está vacía."
        );

        return;
    }

    let eliminado = pila.pop();

    dibujarPila();

    mostrarMensaje(
        "explicacionPila",
        "<b>Operación:</b> POP<br>" +
        "Se eliminó el elemento <b>" + eliminado + "</b> porque era el último en ingresar."
    );

}

/*==================================================
                REINICIAR
===================================================*/

function reiniciarPila() {

    pila = [];

    dibujarPila();

    mostrarMensaje(
        "explicacionPila",
        "La pila fue reiniciada."
    );

}

/*==================================================
                DIBUJAR PILA
===================================================*/

function dibujarPila() {

    let contenedor = document.getElementById("contenedorPila");

    contenedor.innerHTML = "";

    if (pila.length == 0) {

        contenedor.innerHTML =
            "<p style='color:gray;'>La pila está vacía.</p>";

        return;

    }

    /*
        Se recorre desde el último elemento
        para mostrar el TOP arriba.
    */

    for (let i = pila.length - 1; i >= 0; i--) {

        let elemento = document.createElement("div");

        elemento.className = "pilaElemento";

        elemento.innerHTML = pila[i];

        aparecer(elemento);

        contenedor.appendChild(elemento);

    }

}

/*==================================================
                CONSULTAR TOP
===================================================*/

function topPila() {

    if (pila.length == 0) {

        mostrarMensaje(
            "explicacionPila",
            "La pila está vacía."
        );

        return;

    }

    mostrarMensaje(
        "explicacionPila",
        "El elemento que se encuentra en el TOP es <b>" +
        pila[pila.length - 1] +
        "</b>."
    );

}

/*==================================================
                TAMAÑO
===================================================*/

function tamañoPila() {

    mostrarMensaje(
        "explicacionPila",
        "La pila contiene <b>" +
        pila.length +
        "</b> elemento(s)."
    );

}