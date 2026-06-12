# uma-descoberta-por-dia

## Visão

Um pequeno universo digital onde cada visita revela uma nova descoberta — misturando ciência, imaginação, curiosidade e reflexão em uma experiência visual acolhedora e memorável.

A estética funde dois universos: **observatórios astronômicos** (escuro, profundo, cheio de mistério) e **diários de exploradores** (quente, texturizado, humano). A experiência deve parecer uma janela para algo maior.

A saudação é endereçada a uma mulher: "Olá, exploradora."

## Objetivo atual

Aplicação dinâmica com geração de descobertas via OpenAI API, implantada no Vercel:
- Saudação personalizada e tela estilo observatório com estrelas animadas
- Card glassmorphism com descoberta gerada pelo GPT-4o mini
- Botão "Nova Descoberta" para geração sob demanda
- Diário de explorações persistido em localStorage
- Sistema de conquistas por volume acumulado
- Easter eggs: Modo Constelação (5 cliques na saudação) e mensagens especiais a cada 10 visitas

## Stack

- HTML semântico (sem frameworks)
- CSS puro com variáveis customizadas e glassmorphism
- JavaScript Vanilla (sem bundler)
- **Vercel Serverless Functions** (`api/discovery.js`) — Node.js ESM
- **OpenAI SDK v4** (`openai` npm) — modelo `gpt-4o-mini`

## Arquitetura

```
browser (index.html + script.js + style.css)
    └── GET /api/discovery?recent=...
            └── api/discovery.js  →  OpenAI gpt-4o-mini
```

### Arquivos principais

| Arquivo            | Papel                                              |
|--------------------|----------------------------------------------------|
| `index.html`       | Estrutura semântica: canvas, card, histórico, modal |
| `style.css`        | Tema escuro glassmorphism, paleta roxa/parchment   |
| `script.js`        | Lógica frontend: estrelas, API fetch, localStorage |
| `api/discovery.js` | Serverless function — chama OpenAI, retorna JSON   |
| `package.json`     | Dependência `openai`, `"type": "module"`           |
| `vercel.json`      | Config mínima Vercel                               |
| `.env.example`     | Documenta `OPENAI_API_KEY`                         |

### Resposta da API (`/api/discovery`)

```json
{
  "title": "Título curto (≤4 palavras)",
  "fact": "Curiosidade elegante em 2-3 frases",
  "question": "Pergunta reflexiva aberta",
  "rare": false
}
```

`rare: true` aparece em ~10% das gerações — exibe badge "✦ Lendária" no card.

## Paleta de cores

```css
--bg-deep:      #070B17   /* fundo profundo          */
--accent:       #7C3AED   /* roxo principal           */
--accent-light: #C4B5FD   /* roxo claro               */
--text-warm:    #E8D8A8   /* pergaminho quente        */
--text-bright:  #F9FAFB   /* branco brilhante         */
```

## localStorage

| Chave                  | Conteúdo                                  |
|------------------------|-------------------------------------------|
| `descoberta_historico` | Array JSON, máx. 100 items (FIFO)         |
| `descoberta_total`     | Contador acumulado de descobertas         |
| `descoberta_visitas`   | Contador de visitas                       |

## Conquistas

| Threshold | Ícone | Título                          |
|-----------|-------|---------------------------------|
| 10        | 🌱    | Exploradora Iniciante           |
| 25        | 📚    | Colecionadora de Curiosidades   |
| 50        | 🔭    | Investigadora do Desconhecido   |
| 100       | ✦     | Mestre das Descobertas          |

## Como rodar localmente

Requer Vercel CLI para testar a API localmente:

```bash
npm install
cp .env.example .env.local   # adicionar a OPENAI_API_KEY real
npx vercel dev
```

Abre em `http://localhost:3000`.

## Deploy

```bash
vercel --prod
```

Configurar a variável de ambiente `OPENAI_API_KEY` no painel do Vercel antes do primeiro deploy.

## Convenções

- Classes e IDs em kebab-case
- Funções JS em camelCase
- API route em CommonJS-compatível (ESM via `"type":"module"` no package.json)
- Sem bundler — CSS e JS servidos diretamente pelo Vercel como assets estáticos

## Próximos passos

1. Adicionar botão de compartilhamento (Web Share API)
2. Favicon e meta OG para compartilhamento social
3. Animação de entrada do card com fade + slide individual por elemento
4. Filtro de histórico por categoria
5. Considerar PWA com service worker para funcionamento offline parcial
