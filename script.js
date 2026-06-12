// ── Constantes ────────────────────────────────────────────────────────────────

const LS_HISTORY = 'descoberta_historico';
const LS_TOTAL   = 'descoberta_total';
const LS_VISITS  = 'descoberta_visitas';

const CONQUISTAS = [
  { threshold: 10,  icone: '🌱', titulo: 'Exploradora Iniciante',            desc: 'Você acumulou suas primeiras 10 descobertas.' },
  { threshold: 25,  icone: '📚', titulo: 'Colecionadora de Curiosidades',    desc: 'Um quarto de século de descobertas. 25 e contando.' },
  { threshold: 50,  icone: '🔭', titulo: 'Investigadora do Desconhecido',   desc: '50 descobertas. O universo ainda tem muito a revelar.' },
  { threshold: 100, icone: '✦',  titulo: 'Mestre das Descobertas',           desc: '100 descobertas. Sua curiosidade não tem limites.' },
];

// ── Estado ────────────────────────────────────────────────────────────────────

let historico  = JSON.parse(localStorage.getItem(LS_HISTORY) || '[]');
let total      = parseInt(localStorage.getItem(LS_TOTAL)   || '0', 10);
let visitas    = parseInt(localStorage.getItem(LS_VISITS)  || '0', 10);
let buscando   = false;
let cliques    = 0;
let modoConst  = false;
let rafConst   = null;

// ── Canvas: estrelas ──────────────────────────────────────────────────────────

const cvE  = document.getElementById('canvas-estrelas');
const ctxE = cvE.getContext('2d');
let estrelas = [];

function redimensionarE() {
  cvE.width  = window.innerWidth;
  cvE.height = window.innerHeight;
  const qtd  = Math.floor((cvE.width * cvE.height) / 8500);
  estrelas   = Array.from({ length: qtd }, () => ({
    x:     Math.random() * cvE.width,
    y:     Math.random() * cvE.height,
    r:     Math.random() * 1.2 + 0.2,
    alpha: Math.random() * 0.55 + 0.08,
    delta: (Math.random() - 0.5) * 0.005,
  }));
}

function animarE() {
  ctxE.clearRect(0, 0, cvE.width, cvE.height);
  for (const e of estrelas) {
    e.alpha = Math.max(0.04, Math.min(0.85, e.alpha + e.delta));
    if (e.alpha >= 0.85 || e.alpha <= 0.04) e.delta *= -1;
    ctxE.beginPath();
    ctxE.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctxE.fillStyle = `rgba(196,181,253,${e.alpha})`;
    ctxE.fill();
  }
  requestAnimationFrame(animarE);
}

window.addEventListener('resize', redimensionarE);
redimensionarE();
animarE();

// ── Canvas: constelação (easter egg) ─────────────────────────────────────────

const cvC  = document.getElementById('canvas-constelacao');
const ctxC = cvC.getContext('2d');

function ativarConstelacao() {
  if (modoConst) return;
  modoConst = true;

  cvC.width  = window.innerWidth;
  cvC.height = window.innerHeight;
  cvC.classList.add('ativo');
  document.body.classList.add('modo-constelacao');

  const pontos = Array.from({ length: 38 }, () => ({
    x:  Math.random() * cvC.width,
    y:  Math.random() * cvC.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
  }));

  function frame() {
    ctxC.clearRect(0, 0, cvC.width, cvC.height);
    for (const p of pontos) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > cvC.width)  p.vx *= -1;
      if (p.y < 0 || p.y > cvC.height) p.vy *= -1;
    }
    for (let i = 0; i < pontos.length; i++) {
      for (let j = i + 1; j < pontos.length; j++) {
        const dx   = pontos[i].x - pontos[j].x;
        const dy   = pontos[i].y - pontos[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 165) {
          ctxC.beginPath();
          ctxC.moveTo(pontos[i].x, pontos[i].y);
          ctxC.lineTo(pontos[j].x, pontos[j].y);
          ctxC.strokeStyle = `rgba(124,58,237,${0.16 * (1 - dist / 165)})`;
          ctxC.lineWidth   = 0.55;
          ctxC.stroke();
        }
      }
      ctxC.beginPath();
      ctxC.arc(pontos[i].x, pontos[i].y, 1.7, 0, Math.PI * 2);
      ctxC.fillStyle = 'rgba(196,181,253,0.6)';
      ctxC.fill();
    }
    rafConst = requestAnimationFrame(frame);
  }

  frame();

  setTimeout(() => {
    cvC.classList.remove('ativo');
    document.body.classList.remove('modo-constelacao');
    setTimeout(() => {
      cancelAnimationFrame(rafConst);
      ctxC.clearRect(0, 0, cvC.width, cvC.height);
      modoConst = false;
      cliques   = 0;
    }, 1200);
  }, 30000);
}

// ── Referências DOM ───────────────────────────────────────────────────────────

const cardEl          = document.getElementById('card-descoberta');
const carregandoEl    = document.getElementById('card-carregando');
const conteudoEl      = document.getElementById('card-conteudo');
const tituloTagEl     = document.getElementById('titulo-tag');
const fatoEl          = document.getElementById('fato');
const perguntaEl      = document.getElementById('pergunta');
const badgeRaraEl     = document.getElementById('badge-rara');
const btnNova         = document.getElementById('btn-nova');
const historicoListaEl = document.getElementById('historico-lista');
const secaoHistoricoEl = document.getElementById('secao-historico');
const modalEl         = document.getElementById('modal-conquista');
const modalIconeEl    = document.getElementById('modal-icone');
const modalTituloEl   = document.getElementById('modal-titulo-conquista');
const modalDescEl     = document.getElementById('modal-desc-conquista');
const saudacaoEl      = document.getElementById('saudacao-texto');

// ── Card ──────────────────────────────────────────────────────────────────────

function mostrarCarregando() {
  conteudoEl.style.display = 'none';
  carregandoEl.style.display = 'flex';
  carregandoEl.querySelector('p').textContent = 'Consultando o universo…';
}

function mostrarConteudo(dados) {
  tituloTagEl.textContent      = dados.title;
  fatoEl.textContent           = dados.fact;
  perguntaEl.textContent       = dados.question;
  badgeRaraEl.style.display    = dados.rare ? 'inline' : 'none';
  carregandoEl.style.display   = 'none';
  conteudoEl.style.display     = 'block';
}

// ── Histórico ─────────────────────────────────────────────────────────────────

function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day:     'numeric',
    month:   'long',
  });
}

function renderizarHistorico() {
  if (historico.length === 0) {
    secaoHistoricoEl.classList.remove('visivel');
    return;
  }
  secaoHistoricoEl.classList.add('visivel');
  historicoListaEl.innerHTML = '';

  historico.slice(0, 20).forEach(item => {
    const div = document.createElement('div');
    div.className = 'historico-item';
    div.innerHTML =
      `<p class="historico-data">${formatarData(item.date)}</p>` +
      `<p class="historico-titulo-item">${item.title}</p>` +
      `<p class="historico-fato">${item.fact}</p>`;
    historicoListaEl.appendChild(div);
  });
}

function salvarNoHistorico(dados) {
  historico.unshift({
    date:     new Date().toISOString(),
    title:    dados.title,
    fact:     dados.fact,
    question: dados.question,
    rare:     dados.rare,
  });
  if (historico.length > 100) historico = historico.slice(0, 100);
  localStorage.setItem(LS_HISTORY, JSON.stringify(historico));
  renderizarHistorico();
}

// ── Modal de conquista ────────────────────────────────────────────────────────

let modalTimeout = null;

function mostrarModal(icone, titulo, desc, delay = 0) {
  clearTimeout(modalTimeout);
  setTimeout(() => {
    modalIconeEl.textContent  = icone;
    modalTituloEl.textContent = titulo;
    modalDescEl.textContent   = desc;
    modalEl.classList.add('visivel');
    modalTimeout = setTimeout(() => modalEl.classList.remove('visivel'), 5200);
  }, delay);
}

function verificarConquistas(antigoTotal) {
  for (const c of CONQUISTAS) {
    if (antigoTotal < c.threshold && total >= c.threshold) {
      mostrarModal(c.icone, c.titulo, c.desc, 500);
      break;
    }
  }
}

// ── Easter egg: mensagem especial a cada 10 visitas ───────────────────────────

const MENSAGENS_ESPECIAIS = [
  'A curiosidade continua sendo uma das formas mais bonitas de explorar o mundo.',
  'Cada descoberta é uma porta. Você continua abrindo portas.',
  'Existir com curiosidade já é uma forma de resistência.',
  'O universo é maior do que qualquer mapa que já fizemos dele.',
];

function verificarMensagemEspecial() {
  if (visitas > 1 && visitas % 10 === 0) {
    const msg = MENSAGENS_ESPECIAIS[(visitas / 10 - 1) % MENSAGENS_ESPECIAIS.length];
    mostrarModal('✦', 'Uma palavra', msg, 7000);
  }
}

// ── API ───────────────────────────────────────────────────────────────────────

async function buscarDescoberta() {
  const recentes = historico.slice(0, 5).map(h => h.title).join(',');
  const url = recentes
    ? `/api/discovery?recent=${encodeURIComponent(recentes)}`
    : '/api/discovery';
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ── Fluxo principal ───────────────────────────────────────────────────────────

async function carregarDescoberta(animarSaida = false) {
  if (buscando) return;
  buscando = true;
  btnNova.disabled = true;

  if (animarSaida) {
    cardEl.classList.add('saindo');
    await new Promise(r => setTimeout(r, 300));
    cardEl.classList.remove('saindo');
  }

  mostrarCarregando();
  cardEl.classList.add('visivel');

  try {
    const dados     = await buscarDescoberta();
    const anterior  = total;
    total++;
    localStorage.setItem(LS_TOTAL, String(total));
    mostrarConteudo(dados);
    salvarNoHistorico(dados);
    verificarConquistas(anterior);
  } catch {
    carregandoEl.querySelector('p').textContent =
      'Algo interferiu na transmissão. Tente novamente.';
  } finally {
    buscando = false;
    btnNova.disabled = false;
  }
}

// ── Eventos ───────────────────────────────────────────────────────────────────

btnNova.addEventListener('click', () => carregarDescoberta(true));

saudacaoEl.addEventListener('click', () => {
  cliques++;
  if (cliques >= 5) ativarConstelacao();
});

// ── Init ──────────────────────────────────────────────────────────────────────

visitas++;
localStorage.setItem(LS_VISITS, String(visitas));

renderizarHistorico();
verificarMensagemEspecial();
carregarDescoberta();
