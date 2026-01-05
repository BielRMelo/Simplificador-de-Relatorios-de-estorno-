import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { points, additionalInfo } = body;

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API Key não configurada' },
        { status: 500 }
      );
    }

    const pointsText = points
      .map((p: { text: string }, i: number) => `${i + 1}. ${p.text}`)
      .join('\n');

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `Você é um assistente especializado em criar resumos para relatórios de estorno.
Crie um resumo executivo e conciso dos pontos fornecidos, destacando:
- O problema principal
- O contexto da situação
- As ações tomadas
- A justificativa para o estorno

O resumo deve ser profissional, objetivo e adequado para documentação corporativa.
Escreva em português brasileiro, em formato de texto corrido (não use bullet points).
Máximo de 3 parágrafos.`,
          },
          {
            role: 'user',
            content: `Pontos selecionados:\n${pointsText}\n\nInformações adicionais:\n${additionalInfo || 'Nenhuma informação adicional fornecida.'}`,
          },
        ],
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      return NextResponse.json(
        { error: 'Erro ao gerar resumo' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const summary = data.choices[0]?.message?.content;

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Summarize error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
