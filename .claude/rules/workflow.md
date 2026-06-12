# Regra: Workflow

## Setup local

```bash
npm install
cp .env.example .env.local   # preencher com OPENAI_API_KEY real
npx vercel dev               # http://localhost:3000
```

## Ordem de desenvolvimento recomendada

1. **API primeiro** — validar `api/discovery.js` no terminal antes de mexer no frontend
2. **Estrutura HTML** — garantir IDs corretos antes de ajustar CSS
3. **CSS** — paleta e glassmorphism; testar em 375px e 1280px
4. **JS** — lógica de estado, fetch, localStorage
5. **Refinamento** — micro-interações, easter eggs, edge cases

## Ciclo de sessão

- Ler o `CLAUDE.md` do projeto antes de iniciar
- Definir objetivo da sessão
- Testar com `vercel dev` — nunca abrir `index.html` diretamente (a API não funcionará)
- Commits pequenos por feature

## Testar a API isolada

```bash
curl http://localhost:3000/api/discovery
curl "http://localhost:3000/api/discovery?recent=Polvo,Quasares"
```

## Deploy

```bash
vercel --prod
```

Confirmar que `OPENAI_API_KEY` está configurada no painel do Vercel antes de fazer deploy.

## Pontos de atenção

- `api/discovery.js` é ESM — não usar `require()`, usar `import`
- `"type": "module"` no `package.json` afeta todos os `.js` da pasta `api/`
- `script.js` é servido como asset estático — sem módulos ES, sem import/export
- `response_format: { type: 'json_object' }` exige que o prompt mencione JSON — o system prompt já cobre isso
- Nunca expor `OPENAI_API_KEY` no frontend
