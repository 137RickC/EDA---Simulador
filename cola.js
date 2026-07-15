/*==================================================
                COLA (QUEUE)
===================================================*/

// Arreglo que representa la cola
let cola = [];

/*==================================================
                INSERTAR (ENQUEUE)
===================================================*/

function enqueueCola() {

    let valor = obtenerNumero("valorCola");

    if (valor === null) return;

    cola.push(valor);

    dibujarCola();

    mostrarMensaje(
        "explicacionCola",
        "<b>Operación:</b> ENQUEUE (" + valor + ")<br>" +
        "El elemento fue insertado al final de la cola.<br>" +
        "La cola utiliza el principio <b>FIFO (First In First Out)</b>."
    );

    limpiarInput("valorCola");
}

/*==================================================
                ELIMINAR (DEQUEUE)
===================================================*/

function dequeueCola() {

    if (cola.length === 0) {

        mostrarMensaje(
            "explicacionCola",
            "<b>Error:</b> La cola está vacía."
        );

        return;
    }

    let eliminado = cola.shift();

    dibujarCola();

    mostrarMensaje(
        "explicacionCola",
        "<b>Operación:</b> DEQUEUE<br>" +
        "Se eliminó el elemento <b>" + eliminado +
        "</b> porque fue el primero en ingresar."
    );

}

/*==================================================
                REINICIAR
===================================================*/

function reiniciarCola() {

    cola = [];

    dibujarCola();

    mostrarMensaje(
        "explicacionCola",
        "La cola fue reiniciada."
    );

}

/*==================================================
                DIBUJAR COLA
===================================================*/

function dibujarCola() {

    let contenedor = document.getElementById("contenedorCola");

    contenedor.innerHTML = "";

    if (cola.length === 0) {

        contenedor.innerHTML =
            "<p style='color:gray;'>La cola está vacía.</p>";

        return;
    }

    // Etiqueta FRONT

    let front = document.createElement("h3");

    front.innerHTML = "FRONT";

    front.style.width = "100%";

    front.style.textAlign = "left";

    front.style.color = "#1565C0";

    contenedor.appendChild(front);

    // Dibujar elementos

    for (let i = 0; i < cola.length; i++) {

        let elemento = document.createElement("div");

        elemento.className = "colaElemento";

        elemento.innerHTML = cola[i];

        aparecer(elemento);

        contenedor.appendChild(elemento);

    }

    // Etiqueta REAR

    let rear = document.createElement("h3");

    rear.innerHTML = "REAR";

    rear.style.width = "100%";

    rear.style.textAlign = "right";

    rear.style.color = "#1565C0";

    contenedor.appendChild(rear);

}

/*==================================================
                FRENTE
===================================================*/

function frenteCola() {

    if (cola.length === 0) {

        mostrarMensaje(
            "explicacionCola",
            "La cola está vacía."
        );

        return;
    }

    mostrarMensaje(
        "explicacionCola",
        "El elemento en el <b>FRONT</b> es <b>" +
        cola[0] +
        "</b>."
    );

}

/*==================================================
                FINAL
===================================================*/

function finalCola() {

    if (cola.length === 0) {

        mostrarMensaje(
            "explicacionCola",
            "La cola está vacía."
        );

        return;
    }

    mostrarMensaje(
        "explicacionCola",
        "El elemento en el <b>REAR</b> es <b>" +
        cola[cola.length - 1] +
        "</b>."
    );

}

/*==================================================
                TAMAÑO
===================================================*/

function tamañoCola() {

    mostrarMensaje(
        "explicacionCola",
        "La cola contiene <b>" +
        cola.length +
        "</b> elemento(s)."
    );

}