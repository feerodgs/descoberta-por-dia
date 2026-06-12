import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `Você é um curador de descobertas fascinantes para um diário de exploração.

Gere sempre JSON com exatamente este formato (sem texto adicional):
{
  "title": "Título curto e evocativo (máximo 4 palavras)",
  "fact": "Uma curiosidade verdadeira e surpreendente (2-3 frases elegantes)",
  "question": "Uma pergunta reflexiva e aberta relacionada ao fato",
  "rare": false
}

Regras:
- Fatos verificáveis — nunca inventar
- Evitar os fatos mais populares e óbvios (ex: lua, fotossíntese básica, gravidade)
- Variar entre: astronomia, oceanos, psicologia, história, matemática, animais, comportamento humano, invenções, arqueologia, física quântica, neurociência
- Tom acolhedor, elegante, levemente poético
- Em aproximadamente 1 de cada 10 respostas, retorne "rare": true (descoberta excepcionalmente fascinante ou obscura)
- Responder APENAS com JSON válido`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const recentTitles = req.query.recent || '';
  const avoidClause = recentTitles
    ? `Evite temas similares a: ${recentTitles}.`
    : '';

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `Gere uma descoberta fascinante. ${avoidClause}`.trim() },
      ],
      response_format: { type: 'json_object' },
      temperature: 1.0,
      max_tokens: 400,
    });

    const data = JSON.parse(completion.choices[0].message.content);

    if (!data.title || !data.fact || !data.question) {
      throw new Error('Formato de resposta inválido');
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      title: data.title,
      fact: data.fact,
      question: data.question,
      rare: Boolean(data.rare),
    });
  } catch (err) {
    console.error('[discovery]', err);
    return res.status(500).json({
      error: 'Não foi possível gerar uma descoberta agora. Tente novamente.',
    });
  }
}
