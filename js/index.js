// Cambios realizados: En index.js se ha envuelto todo el código en una IIFE, se han renombrado las variables a camelCase, se han eliminado los console.log, se han extraído los eventos a funciones con nombre.

(() => {
    // ---------------------------- MENU DE HAMBURGUESA ------------------------------------
    // Cuando hago CLICK en .Encabezado-btn ---> menu de hamburguesa
    // .Encabezado-btn LE add isActive ---> boton se esconde 
    // .Encabezado-btn2 le add  isActive ---> boton aparece 
    // .Encabezado-menu le add isActive


    //  Cuando hago CLICK en .Encabezado-btn2
    // .Encabezado-btn2 LE REMOVE isActive
    // .Encabezado-menu LE REMOVE isActive
    // .Encabezado-btn LE REMOVE isActive 

    const encabezadoBtn = document.querySelector(`.Encabezado-btn`)
    const encabezadoMenu = document.querySelector(`.Encabezado-menu`)
    const encabezadoBtn2 = document.querySelector(`.Encabezado-btn-2`)

    const abrirMenu = () => {
        encabezadoMenu.classList.toggle(`isActive`)
        encabezadoBtn2.classList.add(`isActive`)
        encabezadoBtn.classList.add(`isActive`)
    }

    const cerrarMenu = () => {
        encabezadoMenu.classList.remove(`isActive`)
        encabezadoBtn2.classList.remove(`isActive`)
        encabezadoBtn.classList.remove(`isActive`)
    }

    if (encabezadoBtn && encabezadoBtn2 && encabezadoMenu) {
        encabezadoBtn.addEventListener(`click`, abrirMenu)
        encabezadoBtn2.addEventListener(`click`, cerrarMenu)
    }


    // ---------------------------- COTIZADOR: SECCION PREGUNTAS FRECUENTES ------------------------------------

    // Cuando hago CLICK en .PreguntasFrecuentes-item  ---> El navegador espera a que pulses cualquiera de los botones.
    // TODOS .Parrafo-desplegable LE REMOVE isActive  ---> Limpia y "apaga" todos los botones (les quita la clase por si alguno ya estaba activo).
    // .Parrafo-desplegable mismo INDEX LE ADD isActive ---> "Enciende" únicamente el botón exacto que acabas de pulsar.

    const preguntasFrecuentesItem = document.querySelectorAll(`.PreguntasFrecuentes-item`)
    const parrafoDesplegable = document.querySelectorAll(`.Parrafo-desplegable`)

    const togglePregunta = (i) => {
        if (parrafoDesplegable[i].classList.contains(`isActive`)) {
            parrafoDesplegable[i].classList.remove(`isActive`)
        } else {
            parrafoDesplegable.forEach((_, j) => {
                parrafoDesplegable[j].classList.remove(`isActive`)
            })
            parrafoDesplegable[i].classList.add(`isActive`)
        }
    }

    preguntasFrecuentesItem.forEach((_, i) => {
        preguntasFrecuentesItem[i].addEventListener(`click`, () => togglePregunta(i))
    })


    // ---------------------------- VIDEOLLAMADA: SECCION HORARIOS ------------------------------------

    // Cuando hago CLICK en cualquier .VideoLlamada-hora
    //     TODOS los .VideoLlamada-hora les REMOVE la clase isActive
    //     .VideoLlamada-hora con ese INDEX le ADD la clase isActive

    const videoLlamadaHora = document.querySelectorAll(`.VideoLlamada-hora`)

    const seleccionarHorario = (i) => {
        videoLlamadaHora.forEach((_, j) => {
            videoLlamadaHora[j].classList.remove(`isActive`)
        })
        videoLlamadaHora[i].classList.add(`isActive`)
    }

    videoLlamadaHora.forEach((_, i) => {
        videoLlamadaHora[i].addEventListener(`click`, () => seleccionarHorario(i))
    })

// ------------------------ GALERÍAS: FILTRO POR CATEGORÍA ----------------------------
    
// ¡Gracias Edu por ayudarme en los comentarios del feedback!

    const filtroLinks = document.querySelectorAll('.Filtro-link') // Botones 
    const galeriasTarjetas = document.querySelectorAll('.Galerias-tarjeta') // fotos
    const categorias = ['todas', 'bodas', 'graduaciones', 'eventos', 'retratos', 'otros'] // Mismo orden que el HTML

    // Función que se ejecuta al hacer clic en un botón del filtro

    const handleFiltroClick = (e, i) => {
        e.preventDefault() // Evita el comportamiento por defecto del clic
        const categoria = categorias[i] // Toma la categoría según la posición (i) del botón pulsado

        // 1. Efecto botón
        filtroLinks.forEach((link) => {
            link.classList.remove('isActive') 
            link.parentElement.classList.remove('isActive') 
        })
        // Activa únicamente el botón pulsado y su <li> padre
        filtroLinks[i].classList.add('isActive') // Pone isActive al <button> pulsado
        filtroLinks[i].parentElement.classList.add('isActive') // Pone isActive al <li> del botón pulsado



        // 2. Recorre cada foto y decide si se muestra o se oculta
        galeriasTarjetas.forEach((tarjeta) => {
            // Es visible si se eligió "todas" O si la tarjeta tiene la clase de esa categoría
            const isVisible = categoria === 'todas' || tarjeta.classList.contains(`Galerias-tarjeta--${categoria}`)
            // Si NO es visible (!isVisible), añade 'isHidden' (display: none); si SÍ es visible, se la quita
            tarjeta.classList.toggle('isHidden', !isVisible)
        })
    }

    // Asigna el evento click a cada botón pasándole el evento (e) y su índice (i)
    filtroLinks.forEach((link, i) => {
        link.addEventListener('click', (e) => handleFiltroClick(e, i))
    })

})()
