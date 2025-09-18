// Variáveis do cronômetro
let startTime = 0;
let elapsed = 0; // tempo já decorrido em ms quando parado
let timerInterval = null;
let running = false;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsEl = document.getElementById('laps');

// Formata milissegundos para mm:ss:hh (hh = centésimos)
function formatTime(ms) {
  const totalCentis = Math.floor(ms / 10);
  const centis = totalCentis % 100;
  const totalSeconds = Math.floor(totalCentis / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n, z = 2) => n.toString().padStart(z, '0');
  return `${pad(minutes)}:${pad(seconds)}:${pad(centis)}.${pad(Math.floor((ms % 10) * 100))}`.slice(0, 14);
}

// Atualiza o mostrador
function update() {
  const now = Date.now();
  const diff = elapsed + (running ? (now - startTime) : 0);
  // Queremos mm:ss:CC (centésimos) — mostrar só até centésimos
  const totalCentis = Math.floor(diff / 10);
  const centis = totalCentis % 100;
  const totalSeconds = Math.floor(totalCentis / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n) => n.toString().padStart(2, '0');
  display.textContent = `${pad(minutes)}:${pad(seconds)}:${pad(centis)}`;
}

// Iniciar
function start() {
  if (running) return;
  running = true;
  startTime = Date.now();
  // Atualiza a cada 25ms para suavidade e economia
  timerInterval = setInterval(update, 25);
  update();
  startBtn.textContent = 'Continuar';
}

// Parar
function stop() {
  if (!running) return;
  running = false;
  elapsed += Date.now() - startTime;
  clearInterval(timerInterval);
  timerInterval = null;
  update();
}

// Zerar
function reset() {
  running = false;
  elapsed = 0;
  startTime = 0;
  clearInterval(timerInterval);
  timerInterval = null;
  display.textContent = '00:00:00';
  lapsEl.innerHTML = '';
  startBtn.textContent = 'Iniciar';
}

// Volta
function lap() {
  const now = running ? (elapsed + (Date.now() - startTime)) : elapsed;
  const totalCentis = Math.floor(now / 10);
  const centis = totalCentis % 100;
  const totalSeconds = Math.floor(totalCentis / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n) => n.toString().padStart(2, '0');
  const text = `${pad(minutes)}:${pad(seconds)}:${pad(centis)}`;

  const index = lapsEl.children.length + 1;
  const div = document.createElement('div');
  div.className = 'lap';
  div.innerHTML = `<div>Volta ${index}</div><div>${text}</div>`;
  // Adiciona no topo
  lapsEl.prepend(div);
}

// Eventos dos botões
startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

// Atalhos de teclado: Espaço start/stop, L volta, R reset
window.addEventListener('keydown', (e) => {
  // prevenir que o espaço role a página
  if (e.code === 'Space') {
    e.preventDefault();
    running ? stop() : start();
  } else if (e.key.toLowerCase() === 'l') {
    lap();
  } else if (e.key.toLowerCase() === 'r') {
    reset();
  }
});

// Inicialização: mostra 00:00:00
update();
