# Regra: Frontend

## Identidade visual

Dois universos fundidos:
- **Observatório astronômico** — fundo escuro e profundo, detalhes em dourado, sensação de imensidão
- **Diário de explorador** — tipografia serifada, texturas quentes, toque humano e pessoal

## Paleta de cores (variáveis CSS)

```css
--cor-fundo: #0d1b2a;            /* azul noturno profundo */
--cor-superficie: #1b2d4f;       /* superfície de cards */
--cor-dourado: #f4c842;          /* destaque principal */
--cor-dourado-suave: #e8a620;    /* hover, bordas ativas */
--cor-pergaminho: #f5f0e8;       /* texto principal */
--cor-pergaminho-suave: #c8bfaf; /* texto secundário */
--cor-teal: #4a9aab;             /* badges de categoria */
```

## Tipografia

- Texto principal (curiosidade, pergunta): fonte serifada — Georgia, serif como fallback
- UI e labels (data, categoria, fonte): system-ui, sans-serif
- Não misturar mais de 2 famílias tipográficas

## Animações

- Entradas: `opacity` + `transform: translateY` — fade-in + slide-up suave
- Transições: 400–500ms, `ease-out`
- Sem animações agressivas, sem loops, sem distrações

## Componentes principais

- **Card central**: largura máxima 700px, centralizado, padding generoso
- **Badge de categoria**: no topo do card, estilo pill/tag discreta
- **Separador**: elemento visual entre curiosidade e pergunta (ex: ✦)
- **Pergunta**: citação com borda lateral dourada e texto em itálico
- **Rodapé do card**: fonte + número da descoberta, discretos

## Regras gerais

- Mobile-first — testar em 375px primeiro
- Contraste WCAG AA mínimo em todos os textos
- Sem dependências externas de CSS
- Variáveis CSS no `:root` para facilitar temas futuros
