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

let modoLimite = 1;
let jugadoresSeleccionados = [];
let enemigosSeleccionados = [];

let pantallaModo = document.getElementById("pantalla-modo");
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

function seleccionarModo(limite) {
  modoLimite = limite;
  pantallaModo.classList.add("oculto");
  pantallaSeleccion.classList.remove("oculto");
  inicializarSeleccion();
}

function inicializarSeleccion() {
  gridSeleccion.innerHTML = "";
  jugadoresSeleccionados = [];
  enemigosSeleccionados = [];
  actualizarNombresSeleccionados();
  btnConfirmar.disabled = true;

  personajesDisponibles.forEach(personaje => {
    let carta = document.createElement("div");
    carta.className = "carta-seleccion";
    carta.innerHTML = `
      <img src="${personaje.imagen}" alt="${personaje.nombre}">
      <h3>${personaje.nombre}</h3>
      <p>HP: ${personaje.vida} | ATK: ${personaje.ataqueBase}</p>
    `;
    carta.onclick = () => seleccionarPersonaje(personaje, carta);
    gridSeleccion.appendChild(carta);
  });
}

function seleccionarPersonaje(personaje, elementoCarta) {
  let esJugador = jugadoresSeleccionados.some(p => p.id === personaje.id);
  let esEnemigo = enemigosSeleccionados.some(p => p.id === personaje.id);

  if (esJugador || esEnemigo) return;

  if (jugadoresSeleccionados.length < modoLimite) {
    let nuevoPersonaje = { ...personaje };
    jugadoresSeleccionados.push(nuevoPersonaje);
    elementoCarta.classList.add("seleccionado-p1");
  } else if (enemigosSeleccionados.length < modoLimite) {
    let nuevoPersonaje = { ...personaje };
    enemigosSeleccionados.push(nuevoPersonaje);
    elementoCarta.classList.add("seleccionado-p2");
  }

  actualizarNombresSeleccionados();

  if (jugadoresSeleccionados.length === modoLimite && enemigosSeleccionados.length === modoLimite) {
    btnConfirmar.disabled = false;
  }
}

function actualizarNombresSeleccionados() {
  let nombresJugador = jugadoresSeleccionados.map(p => p.nombre).join(" & ");
  let nombresEnemigo = enemigosSeleccionados.map(p => p.nombre).join(" & ");

  nombreJugadorSel.innerText = jugadoresSeleccionados.length > 0 ? nombresJugador : "Esperando selección...";
  nombreEnemigoSel.innerText = enemigosSeleccionados.length > 0 ? nombresEnemigo : "Esperando selección...";
}

function confirmarSeleccion() {
  pantallaSeleccion.classList.add("oculto");
  pantallaCombate.classList.remove("oculto");
  panelControl.classList.remove("oculto");
  textoSubtitulo.innerText = `FASE 2: ARENA DE DUELO ${modoLimite} VS ${modoLimite}`;

  btnAtacar.disabled = false;
  logCombate.value = `--- DUELO ${modoLimite} VS ${modoLimite} INICIADO ---\n`;
  renderizarTablero();
}

function crearElementoCarta(personaje, esEnemigo) {
  let porcentajeVida = (personaje.vida / personaje.vidaMax) * 100;
  let claseDerrotado = personaje.vida <= 0 ? "derrotada" : "";
  let claseBorde = esEnemigo ? "borde-enemigo" : "borde-jugador";

  return `
    <div class="carta ${claseBorde} ${claseDerrotado}">
      <img src="${personaje.imagen}" alt="${personaje.nombre}">
      <h3>${personaje.nombre}</h3>
      <div class="barra-vida-fondo">
        <div class="barra-vida-actual ${esEnemigo ? 'barra-enemigo' : 'barra-jugador'}" style="width: ${porcentajeVida}%"></div>
      </div>
      <p>HP: ${personaje.vida}/${personaje.vidaMax} &nbsp; ATK: ~${personaje.ataqueBase}</p>
    </div>
  `;
}

function renderizarTablero() {
  let contenedorJugador = document.getElementById("equipo-jugador");
  let contenedorEnemigo = document.getElementById("equipo-enemigo");

  contenedorJugador.innerHTML = "";
  contenedorEnemigo.innerHTML = "";

  jugadoresSeleccionados.forEach(p => {
    contenedorJugador.innerHTML += crearElementoCarta(p, false);
  });

  enemigosSeleccionados.forEach(p => {
    contenedorEnemigo.innerHTML += crearElementoCarta(p, true);
  });
}

function calcularDaño(ataqueBase) {
  let variacion = Math.floor(Math.random() * 11) - 5;
  return ataqueBase + variacion;
}

function ejecutarTurno() {
  let jugadorVivo = jugadoresSeleccionados.find(p => p.vida > 0);
  let enemigoVivo = enemigosSeleccionados.find(p => p.vida > 0);

  if (!jugadorVivo || !enemigoVivo) return;

  let danoJugador = calcularDaño(jugadorVivo.ataqueBase);
  let danoEnemigo = calcularDaño(enemigoVivo.ataqueBase);

  enemigoVivo.vida -= danoJugador;
  if (enemigoVivo.vida < 0) enemigoVivo.vida = 0;
  logCombate.value += `[ALFA] ${jugadorVivo.nombre} ataca a ${enemigoVivo.nombre} y causa ${danoJugador} de daño.\n`;

  if (enemigoVivo.vida > 0) {
    jugadorVivo.vida -= danoEnemigo;
    if (jugadorVivo.vida < 0) jugadorVivo.vida = 0;
    logCombate.value += `[OMEGA] ${enemigoVivo.nombre} ataca a ${jugadorVivo.nombre} y causa ${danoEnemigo} de daño.\n`;
  } else {
    logCombate.value += `*** ${enemigoVivo.nombre} del Escuadrón Omega ha sido derrotado. ***\n`;
  }

  if (jugadorVivo.vida <= 0) {
    logCombate.value += `*** ${jugadorVivo.nombre} del Escuadrón Alfa ha sido derrotado. ***\n`;
  }

  logCombate.scrollTop = logCombate.scrollHeight;
  renderizarTablero();

  const quedanJugadoresVivos = jugadoresSeleccionados.some(p => p.vida > 0);
  const quedanEnemigosVivos = enemigosSeleccionados.some(p => p.vida > 0);

  if (!quedanEnemigosVivos || !quedanJugadoresVivos) {
    btnAtacar.disabled = true;

    let ganadores = [];
    let equipoGanador = "";

    if (!quedanEnemigosVivos) {
      equipoGanador = "JUGADOR";
      ganadores = jugadoresSeleccionados;
    } else {
      equipoGanador = "ENEMIGO";
      ganadores = enemigosSeleccionados;
    }

    let resumen = `\n=====================================\n`;
    resumen += ` ¡VICTORIA DEL EQUIPO ${equipoGanador}!\n`;
    resumen += `=====================================\n`;
    resumen += `DATOS DE LOS GANADORES:\n`;

    ganadores.forEach(p => {
      resumen += `- ${p.nombre} | Vida restante: ${p.vida}/${p.vidaMax} | Ataque base: ${p.ataqueBase}\n`;
    });

    logCombate.value += resumen;
    logCombate.scrollTop = logCombate.scrollHeight;
  }
}

function reiniciarJuego() {
  pantallaModo.classList.remove("oculto");
  pantallaSeleccion.classList.add("oculto");
  pantallaCombate.classList.add("oculto");
  panelControl.classList.add("oculto");
  
  jugadoresSeleccionados = [];
  enemigosSeleccionados = [];
  logCombate.value = "";
  textoSubtitulo.innerText = "FASE 0: SELECCIONA EL MODO DE JUEGO";
}

btnConfirmar.addEventListener("click", confirmarSeleccion);
btnAtacar.addEventListener("click", ejecutarTurno);
btnReiniciar.addEventListener("click", reiniciarJuego);