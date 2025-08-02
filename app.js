let numeroSecreto = 0;
let intentos = 0;
let listanumeros = [];
let numeromaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (isNaN(numeroUsuario)) {
        asignarTextoElemento('p', 'Por favor, ingresa un número válido.');
        return;
    }

    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez': 'veces'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled')
    } else {
        //El usuario no acertó
    if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'El número secreto es menor.');
    } else {
        asignarTextoElemento('p', 'El número secreto es mayor.');
    }
    intentos = 1;
    limpiarcaja();
}
}

function limpiarcaja () {
   document.querySelector('#valorUsuario').value = '';

}

function generarNumeroSecreto() {
    let numerogenerado = Math.floor(Math.random()*numeromaximo) + 1;
    //Si ya sorteamos todos los nume+meros
    if (listanumeros.length == numeromaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
    
    // Si el número generado esta incluiido en la lista


    if (listanumeros.includes(numerogenerado)) {
        return generarNumeroSecreto ();
    } else {
        listanumeros.push(numerogenerado);
        return numerogenerado;
    }
}
}
function condicionesiniciales (){
asignarTextoElemento('h1', 'Juego del número secreto');
asignarTextoElemento('p', `Indica un número del 1 al ${numeromaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

function reiniciarjuego() {
    //Limpiar la caja
    limpiarcaja();
    //Indicar mensaje de inicio, intervalo de números
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesiniciales();
    //Deshabilitar el botón de nuevo juego
document.querySelector('#reiniciar').setAttribute('disabled','true')
}

condicionesiniciales();