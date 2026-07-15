/*==================================================
            LISTA ENLAZADA SIMPLE
===================================================*/

/*
    Clase Nodo
*/

class Nodo{

    constructor(valor){

        this.valor=valor;
        this.siguiente=null;

    }

}

/*
    Clase Lista Enlazada
*/

class ListaEnlazada{

    constructor(){

        this.cabeza=null;

    }

    /*
        Insertar al final
    */

    insertar(valor){

        let nuevo=new Nodo(valor);

        if(this.cabeza==null){

            this.cabeza=nuevo;

            return;

        }

        let actual=this.cabeza;

        while(actual.siguiente!=null){

            actual=actual.siguiente;

        }

        actual.siguiente=nuevo;

    }

    /*
        Eliminar un valor
    */

    eliminar(valor){

        if(this.cabeza==null){

            return false;

        }

        if(this.cabeza.valor==valor){

            this.cabeza=this.cabeza.siguiente;

            return true;

        }

        let actual=this.cabeza;

        while(actual.siguiente!=null){

            if(actual.siguiente.valor==valor){

                actual.siguiente=actual.siguiente.siguiente;

                return true;

            }

            actual=actual.siguiente;

        }

        return false;

    }

    /*
        Convertir a arreglo
    */

    obtenerElementos(){

        let datos=[];

        let actual=this.cabeza;

        while(actual!=null){

            datos.push(actual.valor);

            actual=actual.siguiente;

        }

        return datos;

    }

    /*
        Vaciar lista
    */

    limpiar(){

        this.cabeza=null;

    }

}

/*==================================================
        OBJETO GLOBAL
===================================================*/

let lista=new ListaEnlazada();

/*==================================================
            INSERTAR
===================================================*/

function insertarLista(){

    let valor=obtenerNumero("valorLista");

    if(valor==null) return;

    lista.insertar(valor);

    dibujarLista();

    mostrarMensaje(

        "explicacionLista",

        "<b>Operación:</b> INSERTAR ("+valor+")<br>" +

        "El nuevo nodo fue agregado al final de la lista enlazada."

    );

    limpiarInput("valorLista");

}

/*==================================================
            ELIMINAR
===================================================*/

function eliminarLista(){

    let valor=obtenerNumero("valorLista");

    if(valor==null) return;

    let eliminado=lista.eliminar(valor);

    dibujarLista();

    if(eliminado){

        mostrarMensaje(

            "explicacionLista",

            "<b>Operación:</b> ELIMINAR ("+valor+")<br>" +

            "El nodo fue eliminado correctamente."

        );

    }else{

        mostrarMensaje(

            "explicacionLista",

            "El valor "+valor+" no existe en la lista."

        );

    }

    limpiarInput("valorLista");

}

/*==================================================
            REINICIAR
===================================================*/

function reiniciarLista(){

    lista.limpiar();

    dibujarLista();

    mostrarMensaje(

        "explicacionLista",

        "La lista fue reiniciada."

    );

}

/*==================================================
            DIBUJAR
===================================================*/

function dibujarLista(){

    let contenedor=document.getElementById("contenedorLista");

    contenedor.innerHTML="";

    let datos=lista.obtenerElementos();

    if(datos.length==0){

        contenedor.innerHTML="<p style='color:gray'>La lista está vacía.</p>";

        return;

    }

    for(let i=0;i<datos.length;i++){

        let bloque=document.createElement("div");

        bloque.className="listaElemento";

        let nodo=document.createElement("div");

        nodo.className="nodo";

        nodo.innerHTML=datos[i];

        aparecer(nodo);

        bloque.appendChild(nodo);

        if(i<datos.length-1){

            let flecha=document.createElement("div");

            flecha.className="flecha";

            flecha.innerHTML="→";

            bloque.appendChild(flecha);

        }

        contenedor.appendChild(bloque);

    }

}

/*==================================================
            BUSCAR
===================================================*/

function buscarLista(valor){

    let actual=lista.cabeza;

    while(actual!=null){

        if(actual.valor==valor)

            return true;

        actual=actual.siguiente;

    }

    return false;

}

/*==================================================
            TAMAÑO
===================================================*/

function tamañoLista(){

    let actual=lista.cabeza;

    let contador=0;

    while(actual!=null){

        contador++;

        actual=actual.siguiente;

    }

    mostrarMensaje(

        "explicacionLista",

        "La lista contiene <b>"+contador+"</b> nodo(s)."

    );

}