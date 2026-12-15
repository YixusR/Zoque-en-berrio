// ELEMENTOS DEL MENÚ DESPLEGABLE

const botonMenu = document.getElementById("botonMenu");

const menuDesplegable = document.getElementById("menuDesplegable");

const opcionGeneral = document.getElementById("opcionGeneral");

const opcionFuentes = document.getElementById("opcionFuentes");


// CONTENEDORES PRINCIPALES

const vistaGeneral = document.getElementById("vistaGeneral");

const vistaFuentes = document.getElementById("vistaFuentes");


// SECCIONES GENERALES

const botones = document.querySelectorAll(".menu button");

const secciones = document.querySelectorAll(".seccion");


// ABRIR Y CERRAR EL MENÚ

botonMenu.addEventListener("click", () => {

    const abierto = menuDesplegable.classList.toggle("mostrar");

    botonMenu.setAttribute("aria-expanded", abierto);

});


// CERRAR EL MENÚ

function cerrarMenu() {

    menuDesplegable.classList.remove("mostrar");

    botonMenu.setAttribute("aria-expanded", "false");

}


// CAMBIAR ENTRE SECCIONES GENERALES

function cambiarSeccion(nombre) {

    vistaGeneral.style.display = "block";

    vistaFuentes.classList.remove("activa");


    secciones.forEach(seccion => {

        seccion.classList.remove("activa");

    });


    botones.forEach(boton => {

        boton.classList.remove("activo");

    });


    const seleccionada = document.getElementById(nombre);

    if (seleccionada) {

        seleccionada.classList.add("activa");

    }


    const botonActivo = document.querySelector(
        `.menu button[data-seccion="${nombre}"]`
    );

    if (botonActivo) {

        botonActivo.classList.add("activo");

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    history.replaceState(null, "", "#" + nombre);

}


// EVENTOS DE LOS BOTONES PRINCIPALES

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        cambiarSeccion(boton.dataset.seccion);

    });

});


// OPCIÓN GENERAL

opcionGeneral.addEventListener("click", () => {

    cerrarMenu();

    cambiarSeccion("inicio");

});


// OPCIÓN FUENTES

opcionFuentes.addEventListener("click", () => {

    cerrarMenu();

    vistaGeneral.style.display = "none";

    vistaFuentes.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    history.replaceState(null, "", "#fuentes");

});


// CERRAR EL MENÚ AL PULSAR FUERA DE ÉL

document.addEventListener("click", (evento) => {

    if (
        !botonMenu.contains(evento.target) &&
        !menuDesplegable.contains(evento.target)
    ) {

        cerrarMenu();

    }

});


// ABRIR UNA SECCIÓN DIRECTAMENTE DESDE EL ENLACE

const seccionInicial = window.location.hash.replace("#", "");

if (seccionInicial === "fuentes") {

    vistaGeneral.style.display = "none";

    vistaFuentes.classList.add("activa");

} else if (
    seccionInicial &&
    document.getElementById(seccionInicial) &&
    document.querySelector(`[data-seccion="${seccionInicial}"]`)
) {

    cambiarSeccion(seccionInicial);

} else {

    cambiarSeccion("inicio");

}