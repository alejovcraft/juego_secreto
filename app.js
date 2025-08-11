let numeroSecreto = 0;
let intentos = 0;
let MaximoNumero=10;
let listaNumeroGenerados=[];


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log("intento numero: "+intentos);
    if(intentos>=3){
        asignarTextoElemento("p","Pediste se acabaron tu numero de intentos :c")
        limpiarCaja();
        document.getElementById("reiniciar").removeAttribute("disabled");
        listaNumeroGenerados=[];
        document.querySelector("#Intentar").setAttribute("disabled","true");
    }
    else{
    if (numeroDeUsuario == numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el Numero Secreto en ${intentos} ${(intentos==1)?"vez":"veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
        document.querySelector("#Intentar").setAttribute("disabled","true");
    }
    else {
        if (numeroDeUsuario < numeroSecreto) {
            asignarTextoElemento("p", "El numero secreto es mayor")
        }
        else {
            asignarTextoElemento("p", "El numero secreto es menor")
        }
        limpiarCaja();
        intentos++;
    }
    }
    return;
    
}


function generarNumeroSecreto() {
    let NumeroGenerado=Math.floor(Math.random() * MaximoNumero) + 1;
    console.log(NumeroGenerado);
    
    if(listaNumeroGenerados.length==MaximoNumero){        
        asignarTextoElemento("p", "Llego al Numero Maximo de Random")
        return null
    }
    else{
        if(listaNumeroGenerados.includes(NumeroGenerado)){
             return generarNumeroSecreto();
        }
        else{
           listaNumeroGenerados.push(NumeroGenerado);
           console.log(listaNumeroGenerados);
           return NumeroGenerado; 
           
        }
    }
    

}

function limpiarCaja(){
document.getElementById("valorUsuario").value="";
}
function arranqueDeElementos(){
asignarTextoElemento('h1', 'Juego del número secreto!');
asignarTextoElemento('p', `Indica un número del 1 al 10`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
console.log(numeroSecreto);
document.getElementById("Intentar").removeAttribute("disabled");
}

function reiniciarTodo(){
    limpiarCaja();
    arranqueDeElementos();
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}

arranqueDeElementos();
