const INICIO = new Date(2025, 0, 1);

function indiceDoDia(total) {
  const hoje = new Date();
  const diff = hoje - INICIO;
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  return Math.abs(dias) % total;
}

function formatarData(data) {
  return data.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function renderizar(descoberta, num) {
  document.getElementById('categoria-badge').textContent = descoberta.categoria;
  document.getElementById('curiosidade').textContent = descoberta.curiosidade;
  document.getElementById('pergunta').textContent = descoberta.pergunta;
  document.getElementById('descoberta-num').textContent = `#${num}`;
  document.getElementById('data-hoje').textContent = formatarData(new Date());

  const fonteEl = document.getElementById('fonte');
  fonteEl.textContent = descoberta.fonte ? `Fonte: ${descoberta.fonte}` : '';

  requestAnimationFrame(() => {
    document.getElementById('card-descoberta').classList.add('visivel');
  });
}

async function iniciar() {
  const resposta = await fetch('./data/discoveries.json');
  const descobertas = await resposta.json();
  const idx = indiceDoDia(descobertas.length);
  renderizar(descobertas[idx], idx + 1);
}

iniciar();
