/* ==========================================
   CONTROL GENERAL DEL PROYECTO
========================================== */

// Al iniciar la página solo se muestra Inicio
window.onload = function () {
    mostrarSeccion("inicio");
};

/*=========================================
    MOSTRAR SECCIONES
=========================================*/

function mostrarSeccion(id){

    let secciones = document.querySelectorAll(".seccion");

    secciones.forEach(function(seccion){

        seccion.classList.add("oculto");

    });

    document.getElementById(id).classList.remove("oculto");

}

/*=========================================
    MENSAJES
=========================================*/

function mostrarMensaje(id,texto){

    document.getElementById(id).innerHTML = texto;

}

/*=========================================
    LIMPIAR INPUT
=========================================*/

function limpiarInput(id){

    document.getElementById(id).value="";

}

/*=========================================
    CREAR ELEMENTO
=========================================*/

function crearDiv(clase,texto){

    let div=document.createElement("div");

    div.className=clase;

    div.innerHTML=texto;

    return div;

}

/*=========================================
    VALIDAR NÚMERO
=========================================*/

function obtenerNumero(id){

    let valor=document.getElementById(id).value;

    if(valor===""){

        alert("Ingrese un número.");

        return null;

    }

    return Number(valor);

}

/*=========================================
    LIMPIAR CONTENEDOR
=========================================*/

function limpiarContenedor(id){

    document.getElementById(id).innerHTML="";

}

/*=========================================
    ANIMACIÓN
=========================================*/

function aparecer(elemento){

    elemento.style.opacity=0;

    elemento.style.transform="scale(0.5)";

    elemento.style.transition=".3s";

    setTimeout(function(){

        elemento.style.opacity=1;

        elemento.style.transform="scale(1)";

    },20);

}