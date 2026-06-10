const preguntas = [

{
pregunta:"¿Qué diferencia al software de los productos manufacturados?",
opciones:[
"Se vende más caro",
"No se desarrolla",
"No se fabrica, se desarrolla",
"Siempre es físico"
],
correcta:2
},

{
pregunta:"¿Qué norma menciona la documentación del Sistema de Gestión de Calidad?",
opciones:[
"ISO 10013",
"ISO 27001",
"ISO 50001",
"ISO 31000"
],
correcta:0
},

{
pregunta:"¿Qué calidad verifica que el sistema haga lo que el cliente espera?",
opciones:[
"Estructural",
"Funcional",
"Visual",
"Preventiva"
],
correcta:0 + 1
},

{
pregunta:"¿Qué estándar clasifica métricas internas, externas y de uso?",
opciones:[
"ISO/IEC 9126",
"CMMI",
"IEEE",
"SCRUM"
],
correcta:0
},

{
pregunta:"¿Qué atributo de McCall mide la facilidad para probar el software?",
opciones:[
"Flexibilidad",
"Testabilidad",
"Portabilidad",
"Integridad"
],
correcta:1
},

{
pregunta:"¿Qué significa ACS?",
opciones:[
"Administración de Calidad",
"Aseguramiento de Calidad del Software",
"Aplicación de Calidad",
"Análisis de Sistemas"
],
correcta:1
},

{
pregunta:"¿Qué modelo exige documentar las no conformidades?",
opciones:[
"IEEE",
"ISO 9126",
"CMMI",
"XP"
],
correcta:2
},

{
pregunta:"¿Qué ocurre si una falla se detecta tarde?",
opciones:[
"Cuesta más corregirla",
"Cuesta menos",
"No afecta",
"Se elimina sola"
],
correcta:0
},

{
pregunta:"¿Qué documento define la estrategia de pruebas?",
opciones:[
"EPSW",
"CMMI",
"UML",
"PMBOK"
],
correcta:0
},

{
pregunta:"¿Qué actividad corrige la causa del error encontrado?",
opciones:[
"Prueba",
"Validación",
"Depuración",
"Inspección"
],
correcta:2
}

];

let actual = 0;
let puntos = 0;
let errores = 0;

const dibujos = [

`
 +---+
 |   |
     |
     |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
     |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
 |   |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|   |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|\\  |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|\\  |
/    |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|\\  |
/ \\  |
     |
=========
`

];

function iniciarJuego(){

document.getElementById("inicio").classList.add("oculto");
document.getElementById("juego").classList.remove("oculto");

mostrarPregunta();

}

function mostrarPregunta(){

if(actual >= preguntas.length){
    finalizar();
    return;
}

const p = preguntas[actual];

document.getElementById("pregunta").innerText =
p.pregunta;

document.getElementById("contadorPregunta").innerText =
`Pregunta ${actual+1} / ${preguntas.length}`;

const opciones =
document.getElementById("opciones");

opciones.innerHTML="";

p.opciones.forEach((texto,index)=>{

const btn=document.createElement("button");

btn.className="opcion";

btn.innerText=texto;

btn.onclick=()=>responder(index);

opciones.appendChild(btn);

});

actualizarBarra();

}

function responder(indice){

const pregunta= preguntas[actual];

const botones =
document.querySelectorAll(".opcion");

botones.forEach(btn=>btn.disabled=true);

if(indice===pregunta.correcta){

botones[indice].classList.add("correcta");

puntos += 10;

}else{

botones[indice].classList.add("incorrecta");

errores++;

document.getElementById("dibujo").textContent =
dibujos[errores];

if(errores >= 6){

setTimeout(()=>{
finalizar();
},1200);

return;

}

}

document.getElementById("puntaje").innerText =
`Puntos: ${puntos}`;

setTimeout(()=>{

actual++;

mostrarPregunta();

},1200);

}

function actualizarBarra(){

const porcentaje =
(actual/preguntas.length)*100;

document.getElementById("barraProgreso").style.width =
porcentaje+"%";

}

function finalizar(){

document.getElementById("juego")
.classList.add("oculto");

document.getElementById("final")
.classList.remove("oculto");

let nota =
(puntos/(preguntas.length*10))*100;

document.getElementById("resultado")
.innerText=`${nota.toFixed(0)}%`;

let mensaje="";

if(nota>=90)
mensaje="🏆 Excelente dominio del tema";

else if(nota>=70)
mensaje="👏 Muy buen trabajo";

else if(nota>=50)
mensaje="🙂 Puedes mejorar";

else
mensaje="📚 Necesitas repasar la unidad";

document.getElementById("mensajeFinal")
.innerText=mensaje;

}

function reiniciarJuego(){

location.reload();

}