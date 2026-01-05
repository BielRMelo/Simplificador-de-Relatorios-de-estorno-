import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const images = formData.getAll('images') as File[];
    const textEntries = formData.getAll('texts');
    
    // Convert text entries to strings (FormData stores them as strings directly)
    const texts: string[] = [];
    for (const entry of textEntries) {
      if (typeof entry === 'string') {
        texts.push(entry);
      } else if (entry instanceof Blob) {
        const text = await entry.text();
        texts.push(text);
      }
    }

    const hasImages = images && images.length > 0;
    const hasTexts = texts && texts.length > 0;

    if (!hasImages && !hasTexts) {
      return NextResponse.json(
        { error: 'Nenhum arquivo enviado' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API Key não configurada' },
        { status: 500 }
      );
    }

    // Build content array for OpenAI
    const contentParts: Array<{ type: string; text?: string; image_url?: { url: string } }> = [];

    // Add instruction text
    contentParts.push({
      type: 'text',
      text: 'Analise o conteúdo a seguir e extraia os pontos-chave para um relatório de estorno:',
    });

    // Add text contents
    if (hasTexts) {
      const allTexts = texts.join('\n\n---\n\n');
      contentParts.push({
        type: 'text',
        text: `\n\nCONTEÚDO DOS ARQUIVOS DE TEXTO:\n\n${allTexts}`,
      });
    }

    // Add image contents
    if (hasImages) {
      const imageContents = await Promise.all(
        images.map(async (image) => {
          const bytes = await image.arrayBuffer();
          const base64 = Buffer.from(bytes).toString('base64');
          const mimeType = image.type || 'image/png';
          return {
            type: 'image_url' as const,
            image_url: {
              url: `data:${mimeType};base64,${base64}`,
            },
          };
        })
      );
      contentParts.push(...imageContents);
    }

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
            content: `Você é um assistente especializado em analisar conversas e documentos relacionados a solicitações de estorno.

IMPORTANTE: Leia e analise TODO o conteúdo fornecido do início ao fim antes de extrair os pontos. Não ignore nenhuma parte da conversa.

Sua tarefa é extrair TODOS os pontos-chave relevantes do conteúdo fornecido e categorizar cada ponto em uma das seguintes categorias:

- problema: Problemas identificados, reclamações, insatisfações, falhas de serviço, promessas não cumpridas
- contexto: Informações importantes como datas, valores, nomes, planos, contratos, números de telefone, relatórios mencionados
- solucao: Soluções propostas, ações tomadas para resolver, acordos, decisões finais, resultados

REGRAS:
1. Leia TODO o conteúdo antes de começar a extrair pontos
2. Extraia TODOS os pontos relevantes para justificar um estorno - não limite artificialmente
3. Inclua datas e valores específicos quando mencionados
4. Capture reclamações e problemas reportados pelo cliente
5. Capture qualquer evidência de falha no serviço ou descumprimento de contrato
6. Seja específico e detalhado em cada ponto

Retorne APENAS um JSON válido no seguinte formato (sem markdown, sem code blocks):
{
  "points": [
    {
      "text": "Texto do ponto extraído com detalhes específicos",
      "category": "problema|contexto|solucao"
    }
  ]
}

Extraia quantos pontos forem necessários (mínimo 10, sem limite máximo) para cobrir todo o conteúdo relevante.`,
          },
          {
            role: 'user',
            content: contentParts,
          },
        ],
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      return NextResponse.json(
        { error: 'Erro ao analisar conteúdo' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: 'Resposta vazia da IA' },
        { status: 500 }
      );
    }

    // Parse the JSON response
    try {
      const parsed = JSON.parse(content);
      const pointsWithIds = parsed.points.map((point: { text: string; category: string }) => ({
        ...point,
        id: crypto.randomUUID(),
        selected: true,
      }));

      return NextResponse.json({ points: pointsWithIds });
    } catch {
      console.error('Failed to parse AI response:', content);
      return NextResponse.json(
        { error: 'Erro ao processar resposta da IA' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
