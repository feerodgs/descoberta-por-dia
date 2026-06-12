# Regra: Conteúdo

## Estrutura de uma descoberta

```json
{
  "id": 1,
  "curiosidade": "Texto da curiosidade — surpreendente, verdadeiro, evocativo.",
  "pergunta": "Uma pergunta aberta que convida à reflexão pessoal ou filosófica.",
  "categoria": "astronomia",
  "fonte": "Opcional — origem ou referência"
}
```

## Tom de voz

- Curioso, não pedante
- Poético quando couber, mas sempre preciso e verificável
- Direto: sem rodeios, sem jargão excessivo
- A pergunta provoca mas não empurra resposta — deve abrir espaço, não fechar

## Regras para a curiosidade

- Deve ser surpreendente de verdade — não trivial ou óbvio
- Fatos verificáveis e específicos, com origem confiável
- Evitar clickbait ("Você não vai acreditar...")
- Tamanho ideal: 2–4 frases, sem listas

## Regras para a pergunta

- Uma única pergunta, aberta e reflexiva
- Não tem resposta certa
- Deve surgir naturalmente da curiosidade — não forçada
- Pode ser pessoal, filosófica, científica ou imaginativa
- Evitar perguntas de sim/não

## Categorias válidas

- `astronomia`
- `biologia`
- `filosofia`
- `história`
- `linguagem`
- `matemática`
- `comportamento`
- `física`
- `neurociência`
- `arte`
- `tempo`

## Como adicionar novas descobertas

1. Adicionar objeto ao array em `data/discoveries.json`
2. Incrementar `id` sequencialmente
3. Manter variedade de categorias — evitar 3 seguidas da mesma
4. Revisar tom e coerência antes de commitar
5. Adicionar em lotes de 7, 14 ou 30 para manter consistência
