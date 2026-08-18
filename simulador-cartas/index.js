const personajesDisponibles = [
  { id: 1, nombre: "Guerrero", vida: 100, vidaMax: 100, ataqueBase: 25, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvS8OlcHKArSE8om2PRHyc6pmBSBDJ0o9uFJQtX_8drA&s=10" },
  { id: 2, nombre: "Mago", vida: 70, vidaMax: 70, ataqueBase: 40, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY1o_piAegMI0OAYLNDXJF45CMq7AFvG-qCLXkPVnk6A&s=10" },
  { id: 3, nombre: "Arquero", vida: 80, vidaMax: 80, ataqueBase: 30, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaEDmQ_Kvg7Rl2RbgXgqvqTx-T-0mmUMcLpHU0KIo5vg&s=10" },
  { id: 4, nombre: "Tanque", vida: 130, vidaMax: 130, ataqueBase: 18, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2OWruZ2bPDqIP-NRcrwjIuRXZY05t3BgCUOZFQWtRlQ&s=10" },
  { id: 5, nombre: "Orco", vida: 110, vidaMax: 110, ataqueBase: 22, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpOm_JlZsquIH0RERkEzcetkf0QWLNsbYzaxyaIW_-cA&s=10" },
  { id: 6, nombre: "Espectro", vida: 65, vidaMax: 65, ataqueBase: 42, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAVVOpoypqD_NG5X-JhH3t1PPr8oSQPIYCw0Etwj834w&s=10" },
  { id: 7, nombre: "Samurai", vida: 75, vidaMax: 75, ataqueBase: 28, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRakMY9EYNGw5cIA6tHk2cgSrY0FEu_0rhnJyZOL_fxCw&s=10" },
  { id: 8, nombre: "Troll", vida: 140, vidaMax: 140, ataqueBase: 20, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMglVYy2eN7wPN9WevZzhqUoP4zjUJtCFQzTvQC8WR3A&s=10" },
  { id: 9, nombre: "payaso-Asesino", vida: 60, vidaMax: 60, ataqueBase: 45, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO-BetfNJ2fOAy6x7ordV92lajY0-GFFc8qhVAeJqiCA&s=10" },
  { id: 10, nombre: "Paladín", vida: 120, vidaMax: 120, ataqueBase: 22, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr2pCyis6s6MKTmHZeGzuAtCTpKTj6AjCB58hUU4xtMw&s=10" }
];

let jugadorSeleccionado = null;
let enemigoSeleccionado = null;

let pantallaSeleccion = document.getElementById("pantalla-seleccion");
let pantallaCombate = document.getElementById("pantalla-combate");
let panelControl = document.getElementById("panel-control");
let gridSeleccion = document.getElementById("grid-seleccion");

let btnConfirmar = document.getElementById("btn-confirmar");
let btnAtacar = document.getElementById("btn-atacar");
let btnReiniciar = document.getElementById("btn-reiniciar");

let nombreJugadorSel = document.getElementById("nombre-jugador-sel");
let nombreEnemigoSel = document.getElementById("nombre-enemigo-sel");
let logCombate = document.getElementById("log-combate");
let textoSubtitulo = document.getElementById("texto-subtitulo");

function inicializarSeleccion() {
  gridSeleccion.innerHTML = "";
  personajesDisponibles.forEach(personaje => {
    let div = document.createElement("div");
    div.className = "card-select";
    div.innerHTML = `
      <div class="img-box">
        <img src="${personaje.imagen}" alt="${personaje.nombre}">
      </div>
      <h4>${personaje.nombre}</h4>
    `;
    div.addEventListener("click", () => seleccionarPersonaje(personaje, div));
    gridSeleccion.appendChild(div);
  });
}

function seleccionarPersonaje(personaje, elemento) {
  if (!jugadorSeleccionado) {
    jugadorSeleccionado = { ...personaje };
    elemento.classList.add("seleccionado-p1");
    nombreJugadorSel.innerText = personaje.nombre;
  } else if (!enemigoSeleccionado && personaje.id !== jugadorSeleccionado.id) {
    enemigoSeleccionado = { ...personaje };
    elemento.classList.add("seleccionado-p2");
    nombreEnemigoSel.innerText = personaje.nombre;
    btnConfirmar.disabled = false;
  }
}

function iniciarCombate() {
  pantallaSeleccion.classList.add("oculto");
  pantallaCombate.classList.remove("oculto");
  panelControl.classList.remove("oculto");
  textoSubtitulo.innerText = "Fase 2: Arena de Duelo 1 vs 1";

  renderizarTablero();
  agregarLog("--- DUELO 1 VS 1 INICIADO ---", "sistema");
}

function renderizarTablero() {
  let contJ = document.getElementById("equipo-jugador");
  let contE = document.getElementById("equipo-enemigo");

  contJ.innerHTML = "";
  contE.innerHTML = "";

  contJ.appendChild(crearElementoCarta(jugadorSeleccionado));
  contE.appendChild(crearElementoCarta(enemigoSeleccionado));
}

function crearElementoCarta(carta) {
  let div = document.createElement("div");
  let estaDerrotada = carta.vida <= 0;
  div.className = estaDerrotada ? "carta derrotada" : "carta";

  let porcentaje = (carta.vida / carta.vidaMax) * 100;
  if (porcentaje < 0) porcentaje = 0;

  div.innerHTML = `
    <div class="img-box">
      <img src="${carta.imagen}" alt="${carta.nombre}">
    </div>
    <h3>${carta.nombre}</h3>
    <div class="barra-vida-bg">
      <div class="barra-vida-fill" style="width: ${porcentaje}%"></div>
    </div>
    <div class="stats">
      <span>HP: ${carta.vida}/${carta.vidaMax}</span>
      <span>ATK: ~${carta.ataqueBase}</span>
    </div>
  `;
  return div;
}

function agregarLog(mensaje, tipo = "dano") {
  let p = document.createElement("p");
  p.className = tipo;
  p.innerText = mensaje;
  logCombate.appendChild(p);
  logCombate.scrollTop = logCombate.scrollHeight;
}

function calcularDano(base) {
  let variacion = Math.floor(Math.random() * 9) - 4;
  let total = base + variacion;
  return total < 5 ? 5 : total;
}

function ejecutarTurno() {
  if (jugadorSeleccionado.vida <= 0 || enemigoSeleccionado.vida <= 0) return;

  let danoJ = calcularDano(jugadorSeleccionado.ataqueBase);
  enemigoSeleccionado.vida -= danoJ;
  if (enemigoSeleccionado.vida < 0) enemigoSeleccionado.vida = 0;
  agregarLog(`${jugadorSeleccionado.nombre} ataca e inflige ${danoJ} de daño.`, "dano");

  if (enemigoSeleccionado.vida > 0) {
    let danoE = calcularDano(enemigoSeleccionado.ataqueBase);
    jugadorSeleccionado.vida -= danoE;
    if (jugadorSeleccionado.vida < 0) jugadorSeleccionado.vida = 0;
    agregarLog(`${enemigoSeleccionado.nombre} contraataca e inflige ${danoE} de daño.`, "dano");
  }

  renderizarTablero();
  verificarGanador();
}

function verificarGanador() {
  if (jugadorSeleccionado.vida <= 0) {
    agregarLog(`--- HAS SIDO DERROTADO POR ${enemigoSeleccionado.nombre.toUpperCase()} ---`, "derrota");
    btnAtacar.disabled = true;
  } else if (enemigoSeleccionado.vida <= 0) {
    agregarLog(`--- ¡VICTORIA! HAS VENCIDO A ${enemigoSeleccionado.nombre.toUpperCase()} ---`, "sistema");
    btnAtacar.disabled = true;
  }
}

function reiniciarJuego() {
  jugadorSeleccionado = null;
  enemigoSeleccionado = null;
  nombreJugadorSel.innerText = "Ninguno";
  nombreEnemigoSel.innerText = "Ninguno";
  btnConfirmar.disabled = true;
  btnAtacar.disabled = false;
  logCombate.innerHTML = "";

  pantallaCombate.classList.add("oculto");
  panelControl.classList.add("oculto");
  pantallaSeleccion.classList.remove("oculto");
  textoSubtitulo.innerText = "Fase 1: Selecciona a tus Combatientes";

  inicializarSeleccion();
}

btnConfirmar.addEventListener("click", iniciarCombate);
btnAtacar.addEventListener("click", ejecutarTurno);
btnReiniciar.addEventListener("click", reiniciarJuego);

inicializarSeleccion();