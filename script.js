
//MENU HAMBURGUESA

let navbar = document.querySelector('#navegation');
document.querySelector('#menu').onclick = () => {
    navbar.classList.toggle('active');
}

//CARRUSEL PARA ZONAS

let dota = document.querySelector('#zonaPrincipal3');
document.querySelector('#imgdota').onclick = () => {
    dota.classList.toggle('active');
    leon.classList.remove('active');
    tarrazu.classList.remove('active');
}

let leon = document.querySelector('#zonaPrincipal2');
document.querySelector('#imgtarrazu').onclick = () => {
    leon.classList.toggle('active');
    dota.classList.remove('active');
    tarrazu.classList.remove('active');
}

let tarrazu = document.querySelector('#zonaPrincipal1');
document.querySelector('#imgleon').onclick = () => {
    tarrazu.classList.toggle('active');
    leon.classList.remove('active');
    dota.classList.remove('active');
}


//CARRUSEL PARA FANZONE

let zona1 = document.querySelector('#fanzone1');
document.querySelector('#fanzone1').onclick = () => {
    zona1.classList.add('active');
    zona2.classList.remove('active');
    zona3.classList.remove('active');
}

let zona2 = document.querySelector('#fanzone2');
document.querySelector('#fanzone2').onclick = () => {
    zona2.classList.toggle('active');
    zona1.classList.remove('active');
    zona3.classList.remove('active');
}

let zona3 = document.querySelector('#fanzone3');
document.querySelector('#fanzone3').onclick = () => {
    zona3.classList.toggle('active');
    zona1.classList.remove('active');
    zona2.classList.remove('active');
}



//CARRUSEL PARA EXPERENCIAS

const texto = document.querySelectorAll('#textosp p');
const titulos = document.querySelectorAll('#titulos h3');
const imagenes = document.querySelectorAll('.imagenesExperencias .imgex');
const btnIzquierda = document.getElementById('arrowl');
const btnDerecha = document.getElementById('arrowr');

let indiceActual = 0;
const total = imagenes.length;

function actualizarCarrusel(nuevoIndice) {

    titulos[indiceActual].classList.remove('active');
    imagenes[indiceActual].classList.remove('active');
    texto[indiceActual].classList.remove('active');


    indiceActual = (nuevoIndice + total) % total;


    titulos[indiceActual].classList.add('active');
    imagenes[indiceActual].classList.add('active');
    texto[indiceActual].classList.add('active');
}

btnDerecha.addEventListener('click', () => {
    actualizarCarrusel(indiceActual + 1);
});

btnIzquierda.addEventListener('click', () => {
    actualizarCarrusel(indiceActual - 1);
});


//ACTIVACION DE MODALES RUTAS

const modal1 = document.getElementById('seccionRutas1');
const btnAbrir1 = document.getElementById('btnAbrirModal1');
const btnCerrar1 = document.getElementById('btnCerrarModal1');

btnAbrir1.addEventListener('click', function () {
    modal1.showModal();
});

btnCerrar1.addEventListener('click', function () {
    modal1.close();
});

const modal2 = document.getElementById('seccionRutas2');
const btnAbrir2 = document.getElementById('btnAbrirModal2');
const btnCerrar2 = document.getElementById('btnCerrarModal2');

btnAbrir2.addEventListener('click', function () {
    modal2.showModal();
});

btnCerrar2.addEventListener('click', function () {
    modal2.close();
});

const modal3 = document.getElementById('seccionRutas3');
const btnAbrir3 = document.getElementById('btnAbrirModal3');
const btnCerrar3 = document.getElementById('btnCerrarModal3');

btnAbrir3.addEventListener('click', function () {
    modal3.showModal();
});

btnCerrar3.addEventListener('click', function () {
    modal3.close();
});


//MODAL PARA FORMULARIO

const inscribirce = document.getElementById('gracias');
const btnAbrirdialog = document.getElementById('btnInscribirse');
const btnCerrardialog = document.getElementById('btnCerrarGracias');

btnAbrirdialog.addEventListener('click', function () {
    inscribirce.showModal();
});

btnCerrardialog.addEventListener('click', function () {
    inscribirce.close();
});

