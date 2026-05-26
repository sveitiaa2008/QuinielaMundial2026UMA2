// ==========================================================================
// CONFIGURACIÓN DE LOS 12 GRUPOS (MUNDIAL EXPANDIDO UMA 2026)
// ==========================================================================
const GRUPOS_MUNDIAL = {
  "GRUPO A": ["México", "Sudáfrica", "Corea", "Chequia"],
  "GRUPO B": ["Canadá", "Bosnia", "Qatar", "Suiza"],
  "GRUPO C": ["Brasil", "Marruecos", "Haití", "Escocia"],
  "GRUPO D": ["Estados Unidos", "Paraguay", "Australia", "Turquía"],
  "GRUPO E": ["Alemania", "Curazao", "Costa de Marfil", "Ecuador"],
  "GRUPO F": ["Países Bajos", "Japón", "Suecia", "Túnez"],
  "GRUPO G": ["Bélgica", "Egipto", "Irán", "Nueva Zelanda"],
  "GRUPO H": ["España", "Cabo Verde", "Arabia", "Uruguay"],
  "GRUPO I": ["Francia", "Senegal", "Irak", "Noruega"],
  "GRUPO J": ["Argentina", "Argelia", "Australia", "Jordania"],
  "GRUPO K": ["Portugal", "República del Congo", "Uzbekistán", "Colombia"],
  "GRUPO L": ["Inglaterra", "Croacia", "Ghana", "Panamá"]
};

// Inicializar Base de Datos de Partidos de Grupo
let PARTIDOS_MUNDIAL = JSON.parse(localStorage.getItem('uma_matches_v17'));
if (!PARTIDOS_MUNDIAL || PARTIDOS_MUNDIAL.length === 0) {
  PARTIDOS_MUNDIAL = [];
  let matchIdCounter = 1;
  Object.keys(GRUPOS_MUNDIAL).forEach(grupo => {
    const equipos = GRUPOS_MUNDIAL[grupo];
    for (let i = 0; i < equipos.length; i++) {
      for (let j = i + 1; j < equipos.length; j++) {
        PARTIDOS_MUNDIAL.push({
          id: matchIdCounter++,
          phase: "Grupos",
          group: grupo,
          homeTeam: equipos[i],
          awayTeam: equipos[j],
          status: "SCHEDULED",
          realResult: null
        });
      }
    }
  });
}

// Estructura Maestra de la Pizarra de Eliminatorias
let CONFIG_LLAVE_VACIA = {
  rondaPreliminar: [
    { id: "P1", home: "1I", away: "2A", next: "O1", slot: "away", votoGanador: null, fijado: false },
    { id: "P2", home: "1J", away: "2B", next: "O2", slot: "away", votoGanador: null, fijado: false },
    { id: "P3", home: "1K", away: "2C", next: "O3", slot: "away", votoGanador: null, fijado: false },
    { id: "P4", home: "1L", away: "2D", next: "O4", slot: "away", votoGanador: null, fijado: false },
    { id: "P5", home: "2E", away: "2F", next: "O5", slot: "away", votoGanador: null, fijado: false },
    { id: "P6", home: "2G", away: "2H", next: "O6", slot: "away", votoGanador: null, fijado: false },
    { id: "P7", home: "2I", away: "2J", next: "O7", slot: "away", votoGanador: null, fijado: false },
    { id: "P8", home: "2K", away: "2L", next: "O8", slot: "away", votoGanador: null, fijado: false }
  ],
  octavos: [
    { id: "O1", home: "1A", away: "Ganador P1", next: "C1", slot: "home", votoGanador: null, fijado: false },
    { id: "O2", home: "1B", away: "Ganador P2", next: "C1", slot: "away", votoGanador: null, fijado: false },
    { id: "O3", home: "1C", away: "Ganador P3", next: "C2", slot: "home", votoGanador: null, fijado: false },
    { id: "O4", home: "1D", away: "Ganador P4", next: "C2", slot: "away", votoGanador: null, fijado: false },
    { id: "O5", home: "1E", away: "Ganador P5", next: "C3", slot: "home", votoGanador: null, fijado: false },
    { id: "O6", home: "1F", away: "Ganador P6", next: "C3", slot: "away", votoGanador: null, fijado: false },
    { id: "O7", home: "1G", away: "Ganador P7", next: "C4", slot: "home", votoGanador: null, fijado: false },
    { id: "O8", home: "1H", away: "Ganador P8", next: "C4", slot: "away", votoGanador: null, fijado: false }
  ],
  cuartos: [
    { id: "C1", home: "Por definir", away: "Por definir", next: "S1", slot: "home", votoGanador: null, fijado: false },
    { id: "C2", home: "Por definir", away: "Por definir", next: "S1", slot: "away", votoGanador: null, fijado: false },
    { id: "C3", home: "Por definir", away: "Por definir", next: "S2", slot: "home", votoGanador: null, fijado: false },
    { id: "C4", home: "Por definir", away: "Por definir", next: "S2", slot: "away", votoGanador: null, fijado: false }
  ],
  semis: [
    { id: "S1", home: "Por definir", away: "Por definir", next: "F1", slot: "home", votoGanador: null, fijado: false },
    { id: "S2", home: "Por definir", away: "Por definir", next: "F1", slot: "away", votoGanador: null, fijado: false }
  ],
  final: [
    { id: "F1", home: "Por definir", away: "Por definir", votoGanador: null, fijado: false }
  ]
};

// Persistencia y Carga de Estado Inicial
let usuarios = JSON.parse(localStorage.getItem('uma_users_v17')) || [
  { name: "Santiago (Admin)", lastname: "Veitia", email: "admin@quiniela.com", password: "admin", role: "admin", status: "active", points: 0 }
];
let predicciones = JSON.parse(localStorage.getItem('uma_preds_v17')) || [];
let usuarioLogueado = JSON.parse(localStorage.getItem('uma_cur_v17')) || null;
let vistaActual = 'grupos'; 

let preSeleccion = { matchId: null, voto: null }; 
let preSeleccionLlave = { fase: null, nodoId: null, slot: null };

let llaveUsuario = JSON.parse(localStorage.getItem('uma_user_bracket_v17')) || JSON.parse(JSON.stringify(CONFIG_LLAVE_VACIA));
let llavesRealesAdmin = JSON.parse(localStorage.getItem('uma_admin_brackets_v17')) || JSON.parse(JSON.stringify(CONFIG_LLAVE_VACIA));

function guardarDB() {
  localStorage.setItem('uma_users_v17', JSON.stringify(usuarios));
  localStorage.setItem('uma_preds_v17', JSON.stringify(predicciones));
  localStorage.setItem('uma_cur_v17', JSON.stringify(usuarioLogueado));
  localStorage.setItem('uma_matches_v17', JSON.stringify(PARTIDOS_MUNDIAL));
  localStorage.setItem('uma_user_bracket_v17', JSON.stringify(llaveUsuario));
  localStorage.setItem('uma_admin_brackets_v17', JSON.stringify(llavesRealesAdmin));
}

// CORREGIDO: Se reestructuró la sintaxis rota del callback cerrando correctamente las llaves del filtro
function validarFaseGruposCompleta() {
  if (!usuarioLogueado) return false;
  const totalPartidosGrupo = PARTIDOS_MUNDIAL.length;
  const userPredsGrupo = predicciones.filter(p => p.userEmail === usuarioLogueado.email && p.confirmado === true && typeof p.matchId === 'number');
  return userPredsGrupo.length === totalPartidosGrupo;
}

function obtenerClasificadosSegunUsuario() {
  let tablasSimuladas = {};
  Object.keys(GRUPOS_MUNDIAL).forEach(grupo => {
    tablasSimuladas[grupo] = {};
    GRUPOS_MUNDIAL[grupo].forEach(eq => { tablasSimuladas[grupo][eq] = { pts: 0 }; });
  });

  const misPreds = predicciones.filter(p => p.userEmail === usuarioLogueado.email && p.confirmado === true);

  PARTIDOS_MUNDIAL.forEach(m => {
    const pred = misPreds.find(p => p.matchId === m.id);
    if (pred) {
      if (pred.prediction === '1') {
        if(tablasSimuladas[m.group][m.homeTeam]) tablasSimuladas[m.group][m.homeTeam].pts += 3;
      } else if (pred.prediction === '2') {
        if(tablasSimuladas[m.group][m.awayTeam]) tablasSimuladas[m.group][m.awayTeam].pts += 3;
      } else if (pred.prediction === 'X') {
        if(tablasSimuladas[m.group][m.homeTeam]) tablasSimuladas[m.group][m.homeTeam].pts += 1;
        if(tablasSimuladas[m.group][m.awayTeam]) tablasSimuladas[m.group][m.awayTeam].pts += 1;
      }
    }
  });

  let lideres = {}; let segundos = {};
  Object.keys(GRUPOS_MUNDIAL).forEach(grupo => {
    const ordenados = Object.keys(tablasSimuladas[grupo]).sort((a,b) => tablasSimuladas[grupo][b].pts - tablasSimuladas[grupo][a].pts);
    const letra = grupo.replace("GRUPO ", ""); 
    lideres[`1${letra}`] = ordenados[0] || `1° ${letra}`;
    segundos[`2${letra}`] = ordenados[1] || `2° ${letra}`;
  });

  return { lideres, segundos };
}

function actualizarEstructuraLlavesConGrupos() {
  const { lideres, segundos } = obtenerClasificadosSegunUsuario();

  CONFIG_LLAVE_VACIA.rondaPreliminar.forEach((nodo, i) => {
    if(!llaveUsuario.rondaPreliminar[i].fijado) {
      llaveUsuario.rondaPreliminar[i].home = lideres[nodo.home] || segundos[nodo.home] || nodo.home;
      llaveUsuario.rondaPreliminar[i].away = lideres[nodo.away] || segundos[nodo.away] || nodo.away;
    }
  });

  CONFIG_LLAVE_VACIA.octavos.forEach((nodo, i) => {
    if (nodo.home.match(/^1[A-L]$/) && !llaveUsuario.octavos[i].fijado) {
      llaveUsuario.octavos[i].home = lideres[nodo.home] || nodo.home;
    }
  });
}

function calcularPuntajesGlobales() {
  usuarios.forEach(usr => {
    if(usr.role === 'admin') return;
    let ptsCalculados = 0;
    const userPreds = predicciones.filter(p => p.userEmail === usr.email && p.confirmado === true);

    PARTIDOS_MUNDIAL.forEach(m => {
      if(m.status === "FINISHED" && m.realResult) {
        const pred = userPreds.find(p => p.matchId === m.id);
        if(pred && pred.prediction === m.realResult) ptsCalculados += 3;
      }
    });

    Object.keys(llavesRealesAdmin).forEach(fase => {
      llavesRealesAdmin[fase].forEach(nodoReal => {
        if (nodoReal.votoGanador) {
          const predUsuario = userPreds.find(p => p.matchId === nodoReal.id);
          if (predUsuario && predUsuario.prediction === nodoReal.votoGanador) {
            ptsCalculados += 5;
          }
        }
      });
    });

    usr.points = ptsCalculados;
  });
  guardarDB();
}

// ==========================================================================
// RENDERIZADOR DEL DOM
// ==========================================================================
function render() {
  const app = document.getElementById('app');
  if (!app) return;
  
  if (!usuarioLogueado) { app.innerHTML = renderAuth(); return; }
  
  if (usuarioLogueado.status === 'pending_payment' && usuarioLogueado.role !== 'admin') { app.innerHTML = renderPayment(); return; }
  if (usuarioLogueado.status === 'pending_approval' && usuarioLogueado.role !== 'admin') { app.innerHTML = renderVerificationScreen(); return; }
  if (usuarioLogueado.status === 'rejected' && usuarioLogueado.role !== 'admin') { app.innerHTML = renderRejectedScreen(); return; }

  app.innerHTML = `
    ${renderNavbar()}
    <div class="max-w-7xl mx-auto p-4 md:p-6 relative z-10">
      ${vistaActual === 'grupos' ? renderFaseGrupos() : ''}
      ${vistaActual === 'eliminatoria' ? renderFaseEliminatoria() : ''}
      ${vistaActual === 'ranking' ? renderRanking() : ''}
      ${usuarioLogueado.role === 'admin' && vistaActual === 'admin_resultados' ? renderAdminResultados() : ''}
      ${usuarioLogueado.role === 'admin' && vistaActual === 'admin_pagos' ? renderAdminPagos() : ''}
    </div>
  `;
}

function renderAuth() {
  return `
    <div class="min-h-screen flex flex-col items-center justify-center p-4">
      <div class="w-full max-w-md space-y-6">
        <div class="p-8 rounded bg-slate-900 border border-white border-opacity-10 shadow-2xl text-center">
          <h1 class="text-2xl md:text-3xl font-black uppercase tracking-wider text-white mb-6">Quiniela Mundial 2026 UMA</h1>
          <form onsubmit="handleAuthAction(event)" class="space-y-4">
            <div id="register-fields" class="space-y-4 hidden">
              <input type="text" id="auth-name" placeholder="Nombre" class="transparent-input">
              <input type="text" id="auth-lastname" placeholder="Apellido" class="transparent-input">
            </div>
            <input type="email" id="auth-email" placeholder="Correo electrónico" required class="transparent-input">
            <input type="password" id="auth-password" placeholder="Contraseña" required class="transparent-input">
            <button type="submit" id="btn-auth" class="w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transition-all mt-2">Entrar</button>
          </form>
          <p id="auth-toggle-text" class="text-center text-xs mt-6 opacity-60 hover:opacity-100 underline cursor-pointer" onclick="toggleAuthMode()">¿No tienes cuenta? Regístrate aquí</p>
        </div>
      </div>
    </div>
  `;
}

window.toggleAuthMode = () => {
  const regFields = document.getElementById('register-fields');
  const btnAuth = document.getElementById('btn-auth');
  const toggleText = document.getElementById('auth-toggle-text');
  
  if (regFields.classList.contains('hidden')) {
    regFields.classList.remove('hidden');
    btnAuth.innerText = "Registrarse e Ingresar";
    toggleText.innerText = "¿Ya tienes cuenta? Inicia sesión aquí";
  } else {
    regFields.classList.add('hidden');
    btnAuth.innerText = "Entrar";
    toggleText.innerText = "¿No tienes cuenta? Regístrate aquí";
  }
};

window.handleAuthAction = (e) => {
  e.preventDefault();
  const email = document.getElementById('auth-email').value;
  const password = document.getElementById('auth-password').value;
  const esRegistro = !document.getElementById('register-fields').classList.contains('hidden');
  
  if (esRegistro) {
    const name = document.getElementById('auth-name').value;
    const lastname = document.getElementById('auth-lastname').value;
    if(!name || !lastname) { alert("Por favor completa tu nombre y apellido"); return; }
    
    const nuevoUsuario = { name, lastname, email, password, role: 'user', status: 'pending_payment', points: 0, paymentRef: null };
    usuarios.push(nuevoUsuario);
    usuarioLogueado = nuevoUsuario;
    guardarDB(); render();
  } else {
    const u = usuarios.find(user => user.email === email && user.password === password);
    if(!u) { alert("Credenciales incorrectas o usuario no registrado"); return; }
    usuarioLogueado = u; 
    guardarDB(); render();
  }
};

function renderPayment() { 
  return `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="p-6 max-w-md w-full text-center space-y-5 rounded-2xl bg-slate-900 border border-white border-opacity-10 shadow-2xl">
        <div>
          <h2 class="text-base font-black uppercase text-red-500 tracking-wider mb-1">Verificación de Pago Requerida</h2>
          <p class="text-xs text-gray-400">Realiza tu pago móvil de inscripción para activar tu cuenta.</p>
        </div>
        <div class="bg-black bg-opacity-40 p-4 rounded-xl border border-white border-opacity-5 text-left space-y-2">
          <p class="text-[10px] uppercase font-black tracking-widest text-red-400 border-b border-white border-opacity-10 pb-1">Datos de Transferencia:</p>
          <div class="text-xs space-y-1">
            <p class="flex justify-between"><span class="opacity-50">Banco:</span> <b class="text-white">Banca Amiga</b></p>
            <p class="flex justify-between"><span class="opacity-50">Cédula:</span> <b class="text-white font-mono">32.235.741</b></p>
            <p class="flex justify-between"><span class="opacity-50">Teléfono:</span> <b class="text-white font-mono">0412-2986949</b></p>
            <p class="flex justify-between items-center pt-1 border-t border-white border-opacity-5 mt-1">
              <span class="opacity-50">Monto Inscripción:</span> 
              <span class="text-emerald-400 font-black text-sm bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 border-opacity-40">2.500,00 Bs</span>
            </p>
          </div>
        </div>
        <form onsubmit="handleSubmitPayment(event)" class="space-y-4">
          <div class="space-y-1.5 text-left">
            <label class="text-[10px] uppercase font-bold tracking-wider opacity-60 px-1">Confirma tu Transacción:</label>
            <input type="text" id="pay-ref" placeholder="Últimos 4 dígitos de Referencia" maxlength="4" required class="transparent-input text-center font-mono text-base tracking-widest">
          </div>
          <button type="submit" class="w-full py-4 rounded-xl font-black text-xs uppercase bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white tracking-widest transition-all">Enviar Referencia</button>
        </form>
        <button onclick="handleLogout()" class="w-full py-3 rounded-xl font-black text-[11px] uppercase bg-slate-800 text-red-400 tracking-widest border border-red-900 border-opacity-20 transition-all mt-1">Salir de la Cuenta</button>
      </div>
    </div>
  `; 
}

window.handleSubmitPayment = (e) => { 
  e.preventDefault(); 
  const ref = document.getElementById('pay-ref').value;
  if(ref.length < 4) { alert("Por favor ingresa los 4 dígitos completos."); return; }
  const idx = usuarios.findIndex(u => u.email === usuarioLogueado.email); 
  usuarios[idx].status = 'pending_approval'; 
  usuarios[idx].paymentRef = ref; 
  usuarioLogueado = usuarios[idx]; 
  guardarDB(); render(); 
};

function renderVerificationScreen() { 
  return `
    <div class="min-h-screen flex items-center justify-center text-center p-4">
      <div class="p-6 max-w-md bg-slate-900 rounded-2xl border border-white border-opacity-10 shadow-2xl space-y-4">
        <div class="text-yellow-500 text-3xl"><i class="fa-solid fa-clock-rotate-left"></i></div>
        <h2 class="text-sm font-black text-yellow-500 uppercase tracking-widest">Pago en Revisión Táctica</h2>
        <p class="text-xs text-gray-400 leading-relaxed">Tu referencia ya fue enviada al sistema de auditoría. Espera a que el administrador valide los fondos para ingresar.</p>
        <button onclick="handleLogout()" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-black text-[11px] uppercase tracking-widest transition-all">Cerrar Sesión</button>
      </div>
    </div>
  `; 
}

function renderRejectedScreen() { 
  return `
    <div class="min-h-screen flex items-center justify-center text-center p-4">
      <div class="p-6 max-w-md bg-slate-900 rounded-2xl border border-red-600 shadow-2xl space-y-3">
        <h2 class="text-sm font-black text-red-500 uppercase tracking-wider">Pago Rehusado</h2>
        <p class="text-xs text-gray-400">La referencia ingresada no fue localizada. Por favor verifica los datos de Banca Amiga e intenta de nuevo.</p>
        <button onclick="reintentarPago()" class="w-full bg-gradient-to-r from-red-600 to-red-700 text-xs font-black py-3.5 rounded-xl text-white uppercase tracking-widest transition-all">Reintentar Reportar</button>
      </div>
    </div>
  `; 
}

window.reintentarPago = () => { 
  const idx = usuarios.findIndex(u => u.email === usuarioLogueado.email); 
  usuarios[idx].status = 'pending_payment'; 
  usuarioLogueado = usuarios[idx]; 
  guardarDB(); render(); 
};

function renderNavbar() {
  return `
    <nav class="max-w-7xl mx-auto my-6 px-4 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-4 z-50">
      <div class="nav-container text-sm font-black uppercase text-white px-5 py-3 rounded">Quiniela UMA</div>
      <div class="nav-container flex flex-wrap justify-center gap-1 p-1 rounded">
        <button class="${vistaActual === 'grupos' ? 'btn-capsule-active' : 'btn-capsule-inactive'}" onclick="changeView('grupos')">Grupos</button>
        <button class="${vistaActual === 'eliminatoria' ? 'btn-capsule-active' : 'btn-capsule-inactive'}" onclick="changeView('eliminatoria')">Pizarra Llaves</button>
        <button class="${vistaActual === 'ranking' ? 'btn-capsule-active' : 'btn-capsule-inactive'}" onclick="changeView('ranking')">Ranking</button>
        ${usuarioLogueado.role === 'admin' ? `
          <button class="${vistaActual === 'admin_resultados' ? 'btn-capsule-active' : 'btn-capsule-inactive'}" onclick="changeView('admin_resultados')">Resultados</button>
          <button class="${vistaActual === 'admin_pagos' ? 'btn-capsule-active' : 'btn-capsule-inactive'}" onclick="changeView('admin_pagos')">Pagos</button>
        ` : ''}
        <button onclick="handleLogout()" class="text-white opacity-60 hover:text-red-500 px-3"><i class="fa-solid fa-power-off"></i></button>
      </div>
    </nav>
  `;
}

window.changeView = (v) => { vistaActual = v; render(); };
window.handleLogout = () => { usuarioLogueado = null; render(); };

function renderFaseGrupos() {
  let html = `<h2 class="text-sm font-black uppercase mb-4 text-red-500">Pronósticos de Fase de Grupos</h2>`;
  let tablasVisuales = {};
  Object.keys(GRUPOS_MUNDIAL).forEach(g => {
    tablasVisuales[g] = {}; GRUPOS_MUNDIAL[g].forEach(e => tablasVisuales[g][e] = { pts: 0 });
  });
  const misPreds = predicciones.filter(p => p.userEmail === usuarioLogueado.email && p.confirmado === true);
  PARTIDOS_MUNDIAL.forEach(m => {
    const p = misPreds.find(pr => pr.matchId === m.id);
    if(p) {
      if(p.prediction === '1') tablasVisuales[m.group][m.homeTeam].pts += 3;
      else if(p.prediction === '2') tablasVisuales[m.group][m.awayTeam].pts += 3;
      else if(p.prediction === 'X') { tablasVisuales[m.group][m.homeTeam].pts += 1; tablasVisuales[m.group][m.awayTeam].pts += 1; }
    }
  });

  Object.keys(GRUPOS_MUNDIAL).forEach(grupo => {
    const partidosGrupo = PARTIDOS_MUNDIAL.filter(m => m.group === grupo);
    const equiposOrdenados = Object.keys(tablasVisuales[grupo]).sort((a,b) => tablasVisuales[grupo][b].pts - tablasVisuales[grupo][a].pts);

    html += `
      <div class="group-wrapper grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-1.5">
          <div class="group-header-square"><h3 class="text-xs font-bold text-white opacity-40 mb-2">${grupo}</h3></div>
          ${partidosGrupo.map(match => {
            const dbPred = predicciones.find(p => p.userEmail === usuarioLogueado.email && p.matchId === match.id);
            const isLocked = dbPred && dbPred.confirmado;
            const currentSelection = dbPred ? dbPred.prediction : null;
            return `
              <div class="match-card-square">
                <div class="flex justify-between items-center text-xs">
                  <span>${match.homeTeam} vs ${match.awayTeam}</span>
                  <div class="flex gap-1">
                    <button onclick="prepararVoto(${match.id}, '1')" ${isLocked ? 'disabled' : ''} class="btn-prediction-square ${currentSelection === '1' ? 'active' : ''}">1</button>
                    <button onclick="prepararVoto(${match.id}, 'X')" ${isLocked ? 'disabled' : ''} class="btn-prediction-square ${currentSelection === 'X' ? 'active' : ''}">X</button>
                    <button onclick="prepararVoto(${match.id}, '2')" ${isLocked ? 'disabled' : ''} class="btn-prediction-square ${currentSelection === '2' ? 'active' : ''}">2</button>
                  </div>
                </div>
                ${preSeleccion.matchId === match.id && !isLocked ? `
                  <div class="confirm-box mt-2">
                    <p class="text-[10px] text-yellow-500 font-bold mb-1">¿Fijar pronóstico? No se podrá cambiar.</p>
                    <button onclick="confirmarVotoEfectivo()" class="bg-emerald-600 text-[10px] px-2 py-0.5 font-bold rounded mr-1">Sí</button>
                    <button onclick="cancelarVotoEfectivo()" class="bg-gray-700 text-[10px] px-2 py-0.5 rounded">No</button>
                  </div>
                ` : ''}
                ${isLocked ? `<div class="text-[9px] text-emerald-400 font-bold mt-1 uppercase"><i class="fa-solid fa-lock"></i> Bloqueada</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
        <div class="lg:col-span-5 bg-black bg-opacity-40 p-4 rounded text-xs self-start">
          <table class="table-posiciones">
            <thead><tr><th class="text-left">Tu Clasificación</th><th>PTS</th></tr></thead>
            <tbody>
              ${equiposOrdenados.map((eq, idx) => `
                <tr class="${idx < 2 ? 'text-red-500 font-bold' : 'opacity-60'}"><td>${idx+1}. ${eq} ${idx < 2 ? '⭐' : ''}</td><td>${tablasVisuales[grupo][eq].pts}</td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  });
  return html;
}

window.prepararVoto = (matchId, voto) => { preSeleccion = { matchId, voto }; render(); };
window.confirmarVotoEfectivo = () => {
  predicciones = predicciones.filter(p => !(p.userEmail === usuarioLogueado.email && p.matchId === preSeleccion.matchId));
  predicciones.push({ userEmail: usuarioLogueado.email, matchId: preSeleccion.matchId, prediction: preSeleccion.voto, confirmado: true });
  preSeleccion = { matchId: null, voto: null };
  guardarDB(); render();
};
window.cancelarVotoEfectivo = () => { preSeleccion = { matchId: null, voto: null }; render(); };

function renderFaseEliminatoria() {
  const gruposListos = validarFaseGruposCompleta();
  if (!gruposListos && usuarioLogueado.role !== 'admin') {
    return `
      <div class="max-w-2xl mx-auto my-12 p-8 text-center bg-slate-900 border border-red-600 rounded space-y-4 shadow-xl">
        <div class="text-red-500 text-4xl mb-2"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h2 class="text-base font-black uppercase tracking-wider text-white">Sección Bloqueada</h2>
        <p class="text-xs text-red-400 font-bold leading-relaxed">Completa todos los partidos de grupos para simular las llaves.</p>
        <button onclick="changeView('grupos')" class="bg-red-600 text-white font-bold text-xs uppercase px-6 py-2.5 rounded">Regresar a Grupos</button>
      </div>
    `;
  }

  actualizarEstructuraLlavesConGrupos();

  return `
    <div class="flex justify-between items-center mb-4 border-b border-white border-opacity-10 pb-2">
      <h2 class="text-sm font-black uppercase text-red-500">Pizarra Táctica de Llaves Eliminatorias</h2>
    </div>
    <div class="bracket-board">
      <div class="bracket-column">
        <div class="text-center font-bold text-[9px] bg-red-900 py-1 mb-2">Preliminar Izq</div>
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[0], 'rondaPreliminar')}
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[1], 'rondaPreliminar')}
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[2], 'rondaPreliminar')}
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[3], 'rondaPreliminar')}
      </div>
      <div class="bracket-column">
        <div class="text-center font-bold text-[9px] bg-slate-800 py-1 mb-2">Octavos Izq</div>
        ${renderNodoInteractivo(llaveUsuario.octavos[0], 'octavos')}
        ${renderNodoInteractivo(llaveUsuario.octavos[1], 'octavos')}
        ${renderNodoInteractivo(llaveUsuario.octavos[2], 'octavos')}
        ${renderNodoInteractivo(llaveUsuario.octavos[3], 'octavos')}
      </div>
      <div class="bracket-column">
        <div class="text-center font-bold text-[9px] bg-slate-800 py-1 mb-2">Cuartos Izq</div>
        ${renderNodoInteractivo(llaveUsuario.cuartos[0], 'cuartos')}
        ${renderNodoInteractivo(llaveUsuario.cuartos[1], 'cuartos')}
      </div>
      <div class="bracket-column" style="flex: 0 0 260px;">
        <div class="text-center font-bold text-[9px] bg-red-600 py-1 mb-2">Centro del Campo</div>
        <div class="space-y-4">
          <div><p class="text-[8px] opacity-40 text-center uppercase mb-1">Semi 1</p>${renderNodoInteractivo(llaveUsuario.semis[0], 'semis')}</div>
          <div><p class="text-[8px] opacity-40 text-center uppercase mb-1">Semi 2</p>${renderNodoInteractivo(llaveUsuario.semis[1], 'semis')}</div>
          <div class="border border-red-500 p-2 bg-black bg-opacity-60 rounded mt-4">
            <p class="text-[10px] font-black text-center text-red-500 uppercase mb-2">🏆 Tu Campeón Mundial</p>
            ${renderNodoInteractivo(llaveUsuario.final[0], 'final')}
          </div>
        </div>
      </div>
      <div class="bracket-column">
        <div class="text-center font-bold text-[9px] bg-slate-800 py-1 mb-2">Cuartos Der</div>
        ${renderNodoInteractivo(llaveUsuario.cuartos[2], 'cuartos')}
        ${renderNodoInteractivo(llaveUsuario.cuartos[3], 'cuartos')}
      </div>
      <div class="bracket-column">
        <div class="text-center font-bold text-[9px] bg-slate-800 py-1 mb-2">Octavos Der</div>
        ${renderNodoInteractivo(llaveUsuario.octavos[4], 'octavos')}
        ${renderNodoInteractivo(llaveUsuario.octavos[5], 'octavos')}
        ${renderNodoInteractivo(llaveUsuario.octavos[6], 'octavos')}
        ${renderNodoInteractivo(llaveUsuario.octavos[7], 'octavos')}
      </div>
      <div class="bracket-column">
        <div class="text-center font-bold text-[9px] bg-red-900 py-1 mb-2">Preliminar Der</div>
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[4], 'rondaPreliminar')}
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[5], 'rondaPreliminar')}
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[6], 'rondaPreliminar')}
        ${renderNodoInteractivo(llaveUsuario.rondaPreliminar[7], 'rondaPreliminar')}
      </div>
    </div>
  `;
}

function renderNodoInteractivo(nodo, faseOrigen) {
  const estaFijado = nodo.fijado === true;
  return `
    <div class="bracket-match-node bg-slate-950 p-2 border border-white border-opacity-5 rounded mb-2">
      <div class="text-[8px] opacity-20 text-center font-bold">LLAVE: ${nodo.id}</div>
      <div ${!estaFijado ? `onclick="prepararFijacionLlave('${faseOrigen}', '${nodo.id}', 'home')"` : ''} class="bracket-team-row flex justify-between items-center p-1 ${!estaFijado ? 'cursor-pointer hover:bg-white hover:bg-opacity-5' : 'opacity-80'} rounded">
        <span class="text-[11px] font-bold truncate ${nodo.votoGanador === 'home' ? 'text-amber-400' : ''}">${nodo.home}</span>
        ${nodo.votoGanador === 'home' ? '<i class="fa-solid fa-chevron-right text-amber-400 text-[10px]"></i>' : ''}
      </div>
      <div class="border-t border-white border-opacity-5 my-1"></div>
      <div ${!estaFijado ? `onclick="prepararFijacionLlave('${faseOrigen}', '${nodo.id}', 'away')"` : ''} class="bracket-team-row flex justify-between items-center p-1 ${!estaFijado ? 'cursor-pointer hover:bg-white hover:bg-opacity-5' : 'opacity-80'} rounded">
        <span class="text-[11px] font-bold truncate ${nodo.votoGanador === 'away' ? 'text-amber-400' : ''}">${nodo.away}</span>
        ${nodo.votoGanador === 'away' ? '<i class="fa-solid fa-chevron-right text-amber-400 text-[10px]"></i>' : ''}
      </div>
      ${preSeleccionLlave.nodoId === nodo.id && preSeleccionLlave.fase === faseOrigen && !estaFijado ? `
        <div class="mt-2 p-1.5 bg-slate-900 border border-yellow-500 rounded text-center">
          <p class="text-[9px] text-yellow-400 font-bold mb-1">¿Fijar este ganador?</p>
          <div class="flex gap-1 justify-center">
            <button onclick="confirmarFijacionLlaveEfectiva()" class="bg-emerald-600 text-[8px] px-2 py-0.5 rounded font-bold text-white">Sí</button>
            <button onclick="cancelarFijacionLlave()" class="bg-gray-700 text-[8px] px-2 py-0.5 rounded text-white">No</button>
          </div>
        </div>
      ` : ''}
      ${estaFijado ? `<div class="text-[8px] text-center text-red-500 font-black mt-1 uppercase tracking-widest"><i class="fa-solid fa-lock"></i> FIJA</div>` : ''}
    </div>
  `;
}

window.prepararFijacionLlave = (fase, nodoId, slot) => { preSeleccionLlave = { fase, nodoId, slot }; render(); };
window.cancelarFijacionLlave = () => { preSeleccionLlave = { fase: null, nodoId: null, slot: null }; render(); };
window.confirmarFijacionLlaveEfectiva = () => {
  const { fase, nodoId, slot } = preSeleccionLlave;
  let nodoActual = llaveUsuario[fase].find(n => n.id === nodoId);
  if (nodoActual) {
    const nombreGanador = (slot === 'home') ? nodoActual.home : nodoActual.away;
    if (!nombreGanador || nombreGanador.includes("Por definir") || nombreGanador.includes("Ganador")) {
      preSeleccionLlave = { fase: null, nodoId: null, slot: null }; render(); return;
    }
    nodoActual.votoGanador = slot;
    nodoActual.fijado = true;
    predicciones.push({ userEmail: usuarioLogueado.email, matchId: nodoActual.id, prediction: slot, confirmado: true });

    if (nodoActual.next) {
      Object.keys(llaveUsuario).forEach(faseDest => {
        let dest = llaveUsuario[faseDest].find(x => x.id === nodoActual.next);
        if (dest) {
          if (nodoActual.slot === 'home') dest.home = nombreGanador;
          else dest.away = nombreGanador;
        }
      });
    }
  }
  preSeleccionLlave = { fase: null, nodoId: null, slot: null };
  guardarDB(); render();
};

function renderRanking() {
  const ordenados = [...usuarios].filter(u => u.role !== 'admin' && u.status === 'active').sort((a,b) => b.points - a.points);
  return `
    <div class="max-w-md mx-auto p-4 space-y-3">
      <p class="font-black text-red-500 uppercase text-center mb-4 tracking-widest text-sm">Clasificación General UMA</p>
      <div class="space-y-2.5">
        ${ordenados.map((u, i) => {
          let estiloCuadro = 'bg-black bg-opacity-30 border border-white border-opacity-5 p-3';
          let estiloTexto = 'text-white';
          let prefijo = `#${i+1}`;

          if (i === 0) {
            estiloCuadro = 'bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 border-2 border-amber-500 p-4 shadow-xl';
            estiloTexto = 'text-amber-400 font-black text-sm';
            prefijo = '🏆 #1';
          } else if (i === 1) {
            estiloCuadro = 'bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 border-2 border-slate-400 p-3.5';
            estiloTexto = 'text-slate-300 font-bold';
            prefijo = '🥈 #2';
          } else if (i === 2) {
            estiloCuadro = 'bg-gradient-to-r from-orange-950 via-slate-900 to-orange-950 border border-orange-700 p-3.5';
            estiloTexto = 'text-orange-300 font-bold';
            prefijo = '🥉 #3';
          }

          return `
            <div class="${estiloCuadro} flex justify-between items-center rounded-md transform hover:translate-x-1 transition-all duration-200">
              <span class="${estiloTexto} uppercase tracking-wide">${prefijo} ${u.name} ${u.lastname}</span>
              <span class="font-black px-2.5 py-1 rounded bg-black bg-opacity-40 border border-white border-opacity-5 ${i === 0 ? 'text-amber-400' : 'text-red-500'}">${u.points} PTS</span>
            </div>
          `;
        }).join('')}
        ${ordenados.length === 0 ? '<p class="text-center opacity-40 py-4 text-xs">No hay estudiantes activos en competencia todavía.</p>' : ''}
      </div>
    </div>
  `;
}

function renderAdminResultados() {
  return `
    <div class="space-y-6">
      <h2 class="text-sm font-black uppercase text-red-500 border-b border-white border-opacity-10 pb-2">Resultados Oficiales (Admin)</h2>
      <div class="p-4 bg-slate-900 rounded space-y-3">
        <p class="text-xs font-black text-amber-500 uppercase tracking-wider"><i class="fa-solid fa-list-check mr-1"></i> 1. Resultados de Fase de Grupos</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          ${PARTIDOS_MUNDIAL.map(m => `
            <div class="p-3 bg-black bg-opacity-40 rounded flex justify-between items-center border border-white border-opacity-5">
              <span>${m.homeTeam} vs ${m.awayTeam} -> <b class="text-red-500">${m.realResult || 'Falta'}</b></span>
              <div class="flex gap-1">
                <button onclick="cargarResultadoOficialGrupo(${m.id}, '1')" class="bg-slate-800 hover:bg-slate-700 px-2 py-1 font-bold rounded">G1</button>
                <button onclick="cargarResultadoOficialGrupo(${m.id}, 'X')" class="bg-slate-800 hover:bg-slate-700 px-2 py-1 font-bold rounded">X</button>
                <button onclick="cargarResultadoOficialGrupo(${m.id}, '2')" class="bg-slate-800 hover:bg-slate-700 px-2 py-1 font-bold rounded">G2</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="p-4 bg-slate-900 rounded space-y-4">
        <p class="text-xs font-black text-amber-500 uppercase tracking-wider"><i class="fa-solid fa-trophy mr-1"></i> 2. Ganadores Reales Eliminatoria</p>
        ${Object.keys(llavesRealesAdmin).map(fase => `
          <div class="border-t border-white border-opacity-5 pt-3">
            <p class="text-[10px] font-black uppercase text-red-400 mb-2">${fase.replace(/([A-Z])/g, ' $1')}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
              ${llavesRealesAdmin[fase].map(nodo => `
                <div class="p-2 bg-black bg-opacity-30 border border-white border-opacity-5 rounded flex flex-col gap-1.5">
                  <div class="flex justify-between font-mono text-[9px] opacity-40">
                    <span>ID: ${nodo.id}</span>
                    <span>GANÓ: <b class="text-emerald-400">${nodo.votoGanador ? (nodo.votoGanador === 'home' ? 'HOME' : 'AWAY') : '---'}</b></span>
                  </div>
                  <div class="flex flex-col gap-1">
                    <button onclick="cargarGanadorRealLlave('${fase}', '${nodo.id}', 'home')" class="text-left bg-slate-900 p-1 px-2 rounded truncate ${nodo.votoGanador === 'home' ? 'border border-emerald-500 text-emerald-400' : ''}">🏠 ${nodo.home}</button>
                    <button onclick="cargarGanadorRealLlave('${fase}', '${nodo.id}', 'away')" class="text-left bg-slate-900 p-1 px-2 rounded truncate ${nodo.votoGanador === 'away' ? 'border border-emerald-500 text-emerald-400' : ''}">🚀 ${nodo.away}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

window.cargarResultadoOficialGrupo = (matchId, resultadoReal) => {
  let idx = PARTIDOS_MUNDIAL.findIndex(m => m.id === matchId);
  if (idx !== -1) {
    PARTIDOS_MUNDIAL[idx].realResult = resultadoReal;
    PARTIDOS_MUNDIAL[idx].status = "FINISHED";
    calcularPuntajesGlobales(); render();
  }
};

window.cargarGanadorRealLlave = (fase, nodoId, slotGanador) => {
  let nodo = llavesRealesAdmin[fase].find(n => n.id === nodoId);
  if (nodo) {
    nodo.votoGanador = slotGanador;
    const nombreGanadorReal = (slotGanador === 'home') ? nodo.home : nodo.away;
    if (nodo.next) {
      Object.keys(llavesRealesAdmin).forEach(faseDest => {
        let dest = llavesRealesAdmin[faseDest].find(x => x.id === nodo.next);
        if (dest) {
          if (nodo.slot === 'home') dest.home = nombreGanadorReal;
          else dest.away = nombreGanadorReal;
        }
      });
    }
    calcularPuntajesGlobales(); render();
  }
};

function renderAdminPagos() {
  const listadoEstudiantes = usuarios.filter(u => u.role !== 'admin');
  return `
    <div class="space-y-4">
      <h2 class="text-sm font-black uppercase text-red-500 border-b border-white border-opacity-10 pb-2">Control de Pagos Móviles (Auditoría)</h2>
      <div class="flex flex-col gap-0">
        ${listadoEstudiantes.map((u, index) => `
          <div class="py-4 px-2 bg-slate-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <p class="text-white font-black uppercase text-xs tracking-wide">${u.name} ${u.lastname}</p>
              <p class="text-[11px] opacity-40 font-mono mt-0.5">${u.email}</p>
              <div class="mt-2 flex items-center gap-2">
                <span class="text-gray-400 text-[11px]">4 Dígitos Referencia:</span>
                <span class="text-yellow-500 font-mono font-black text-xs bg-black bg-opacity-40 px-2 py-0.5 rounded border border-yellow-600 border-opacity-30">${u.paymentRef || 'SIN REPORTAR'}</span>
              </div>
            </div>
            <div class="flex gap-1 self-end md:self-center">
              ${u.status !== 'active' ? `
                <button onclick="auditarPagoEstudiante('${u.email}', 'active')" class="bg-emerald-600 hover:bg-emerald-700 font-bold px-3 py-1.5 rounded text-white text-[10px] uppercase">Aceptar Pago</button>
                <button onclick="auditarPagoEstudiante('${u.email}', 'rejected')" class="bg-red-600 hover:bg-red-700 font-bold px-3 py-1.5 rounded text-white text-[10px] uppercase">Rechazar</button>
              ` : '<span class="text-emerald-400 font-bold uppercase text-[10px] px-2 py-1 bg-emerald-950 bg-opacity-40 rounded border border-emerald-800">Verificado</span>'}
            </div>
          </div>
          ${index !== listadoEstudiantes.length - 1 ? '<div class="w-full border-t border-white border-opacity-10 my-1"></div>' : ''}
        `).join('')}
      </div>
    </div>
  `;
}

window.auditarPagoEstudiante = (email, nuevoEstado) => { 
  const idx = usuarios.findIndex(u => u.email === email); 
  if(idx !== -1) { usuarios[idx].status = nuevoEstado; guardarDB(); render(); } 
};

// Inicialización Automática
document.addEventListener("DOMContentLoaded", () => {
  render();
});function renderPayment() { 
  return `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="p-6 max-w-md w-full text-center space-y-5 rounded-2xl bg-slate-900 border border-white border-opacity-10 shadow-2xl">
        <div>
          <h2 class="text-base font-black uppercase text-red-500 tracking-wider mb-1">Verificación de Pago Requerida</h2>
          <p class="text-xs text-gray-400">Realiza tu pago móvil de inscripción para activar tu cuenta.</p>
        </div>
        <div class="bg-black bg-opacity-40 p-4 rounded-xl border border-white border-opacity-5 text-left space-y-2">
          <p class="text-[10px] uppercase font-black tracking-widest text-red-400 border-b border-white border-opacity-10 pb-1">Datos de Transferencia:</p>
          <div class="text-xs space-y-1">
            <p class="flex justify-between"><span class="opacity-50">Banco:</span> <b class="text-white">Bancamiga</b></p>
            <p class="flex justify-between"><span class="opacity-50">RIF:</span> <b class="text-white font-mono">J-504785776</b></p>
            <p class="flex justify-between"><span class="opacity-50">Teléfono:</span> <b class="text-white font-mono">0414-2410834</b></p>
            <p class="flex justify-between items-center pt-1 border-t border-white border-opacity-5 mt-1">
              <span class="opacity-50">Monto Inscripción:</span> 
              <span class="text-emerald-400 font-black text-sm bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 border-opacity-40">2.500,00 Bs</span>
            </p>
          </div>
        </div>
        <form onsubmit="handleSubmitPayment(event)" class="space-y-4">
          <div class="space-y-1.5 text-left">
            <label class="text-[10px] uppercase font-bold tracking-wider opacity-60 px-1">Confirma tu Transacción:</label>
            <input type="text" id="pay-ref" placeholder="Últimos 4 dígitos de Referencia" maxlength="4" required class="transparent-input text-center font-mono text-base tracking-widest">
          </div>
          <button type="submit" class="w-full py-4 rounded-xl font-black text-xs uppercase bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white tracking-widest transition-all">Enviar Referencia</button>
        </form>
        <button onclick="handleLogout()" class="w-full py-3 rounded-xl font-black text-[11px] uppercase bg-slate-800 text-red-400 tracking-widest border border-red-900 border-opacity-20 transition-all mt-1">Salir de la Cuenta</button>
      </div>
    </div>
  `; 
}