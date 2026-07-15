/*=========================================
        ÁRBOL BINARIO DE BÚSQUEDA
==========================================*/

class NodoArbol{

    constructor(valor){

        this.valor = valor;
        this.izquierda = null;
        this.derecha = null;

    }

}

class ArbolBinario{

    constructor(){

        this.raiz = null;

    }

    insertar(valor){

        const nuevo = new NodoArbol(valor);

        if(this.raiz == null){

            this.raiz = nuevo;
            return;

        }

        this.insertarNodo(this.raiz,nuevo);

    }

    insertarNodo(actual,nuevo){

        if(nuevo.valor < actual.valor){

            if(actual.izquierda == null){

                actual.izquierda = nuevo;

            }else{

                this.insertarNodo(actual.izquierda,nuevo);

            }

        }else{

            if(actual.derecha == null){

                actual.derecha = nuevo;

            }else{

                this.insertarNodo(actual.derecha,nuevo);

            }

        }

    }

    buscar(valor){

        return this.buscarNodo(this.raiz,valor);

    }

    buscarNodo(nodo,valor){

        if(nodo == null)
            return false;

        if(valor == nodo.valor)
            return true;

        if(valor < nodo.valor)
            return this.buscarNodo(nodo.izquierda,valor);

        return this.buscarNodo(nodo.derecha,valor);

    }

    eliminar(valor){

        this.raiz = this.eliminarNodo(this.raiz,valor);

    }

    eliminarNodo(nodo,valor){

        if(nodo==null)
            return null;

        if(valor < nodo.valor){

            nodo.izquierda=this.eliminarNodo(nodo.izquierda,valor);

            return nodo;

        }

        if(valor > nodo.valor){

            nodo.derecha=this.eliminarNodo(nodo.derecha,valor);

            return nodo;

        }

        // Nodo hoja

        if(nodo.izquierda==null && nodo.derecha==null)
            return null;

        // Un hijo

        if(nodo.izquierda==null)
            return nodo.derecha;

        if(nodo.derecha==null)
            return nodo.izquierda;

        // Dos hijos

        let sucesor=this.minimo(nodo.derecha);

        nodo.valor=sucesor.valor;

        nodo.derecha=this.eliminarNodo(nodo.derecha,sucesor.valor);

        return nodo;

    }

    minimo(nodo){

        while(nodo.izquierda!=null){

            nodo=nodo.izquierda;

        }

        return nodo;

    }

}

const arbol = new ArbolBinario();

/*=========================================
            INSERTAR
==========================================*/

function insertarArbol(){

    let valor = obtenerNumero("valorArbol");

    if(valor==null) return;

    arbol.insertar(valor);

    dibujarArbol();

    mostrarMensaje(

        "explicacionArbol",

        "<b>Insertar:</b> "+valor+
        "<br>El nodo fue agregado respetando la propiedad del Árbol Binario de Búsqueda."

    );

    limpiarInput("valorArbol");

}

/*=========================================
            BUSCAR
==========================================*/

function buscarArbol(){

    let valor = obtenerNumero("valorArbol");

    if(valor==null) return;

    if(arbol.buscar(valor)){

        mostrarMensaje(

            "explicacionArbol",

            "El valor <b>"+valor+"</b> fue encontrado."

        );

    }else{

        mostrarMensaje(

            "explicacionArbol",

            "El valor <b>"+valor+"</b> no existe."

        );

    }

}

/*=========================================
            ELIMINAR
==========================================*/

function eliminarArbol(){

    let valor = obtenerNumero("valorArbol");

    if(valor==null) return;

    arbol.eliminar(valor);

    dibujarArbol();

    mostrarMensaje(

        "explicacionArbol",

        "Se eliminó el nodo <b>"+valor+"</b>."

    );

    limpiarInput("valorArbol");

}

/*=========================================
            REINICIAR
==========================================*/

function reiniciarArbol(){

    arbol.raiz=null;

    dibujarArbol();

    mostrarMensaje(

        "explicacionArbol",

        "El árbol fue reiniciado."

    );

}

/*=========================================
        DIBUJAR ÁRBOL
==========================================*/

function dibujarArbol(){

    const contenedor=document.getElementById("contenedorArbol");

    const svg=document.getElementById("lineasArbol");

    svg.innerHTML="";

    contenedor.querySelectorAll(".nodoArbol").forEach(n=>n.remove());

    dibujarNodo(arbol.raiz,contenedor,svg,500,40,220);

}

function dibujarNodo(nodo,contenedor,svg,x,y,espacio){

    if(nodo==null)
        return;

    let div=document.createElement("div");

    div.className="nodoArbol";

    div.innerHTML=nodo.valor;

    div.style.left=(x-25)+"px";

    div.style.top=y+"px";

    contenedor.appendChild(div);

    aparecer(div);

    // Hijo izquierdo

    if(nodo.izquierda!=null){

        dibujarLinea(svg,x,y+25,x-espacio,y+105);

        dibujarNodo(

            nodo.izquierda,

            contenedor,

            svg,

            x-espacio,

            y+80,

            espacio/1.8

        );

    }

    // Hijo derecho

    if(nodo.derecha!=null){

        dibujarLinea(svg,x,y+25,x+espacio,y+105);

        dibujarNodo(

            nodo.derecha,

            contenedor,

            svg,

            x+espacio,

            y+80,

            espacio/1.8

        );

    }

}
function dibujarLinea(svg,x1,y1,x2,y2){

    const linea=document.createElementNS(

        "http://www.w3.org/2000/svg",

        "line"

    );

    linea.setAttribute("x1",x1);

    linea.setAttribute("y1",y1);

    linea.setAttribute("x2",x2);

    linea.setAttribute("y2",y2);

    linea.setAttribute("stroke","#444");

    linea.setAttribute("stroke-width","3");

    svg.appendChild(linea);

}