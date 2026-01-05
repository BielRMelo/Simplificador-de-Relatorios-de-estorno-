import { NextRequest, NextResponse } from 'next/server';

interface OperationData {
  nomeOperacao: string;
  planoContratado: string;
  valorTotalCompra: string;
  valorEstornado: string;
  tipoEstorno: 'integral' | 'parcial' | '';
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { operationData, summary } = body as {
      operationData: OperationData;
      summary: string;
    };

    const tipoEstornoText =
      operationData.tipoEstorno === 'integral'
        ? '(X) Integral\n  ( ) Parcial'
        : operationData.tipoEstorno === 'parcial'
        ? '( ) Integral\n  (X) Parcial'
        : '( ) Integral\n  ( ) Parcial';

    const report = `RELATÓRIO DE SOLICITAÇÃO DE ESTORNO DE VALORES – PAGAMENTO COM CARTÃO DE CRÉDITO

════════════════════════════════════════════════════════════════════════════════

1. DADOS DA OPERAÇÃO

Nome da Operação / Projeto: ${operationData.nomeOperacao || '[Não informado]'} / ${operationData.planoContratado || '[Não informado]'}
Valor Total da Compra: R$ ${operationData.valorTotalCompra || '0,00'}
Valor a Ser Estornado: R$ ${operationData.valorEstornado || '0,00'}

Tipo de Estorno Solicitado:
  ${tipoEstornoText}

════════════════════════════════════════════════════════════════════════════════

2. MOTIVO DA SOLICITAÇÃO DE ESTORNO

${summary || '[Motivo não informado]'}

════════════════════════════════════════════════════════════════════════════════

3. DECLARAÇÃO DO COORDENADOR DO SQUAD RESPONSÁVEL

Nome do Coordenador: Erick Alexandre
Squad / Área Responsável: Squad Grizzlies

Declaração:
[Espaço reservado para a declaração do coordenador]

════════════════════════════════════════════════════════════════════════════════

Documento gerado automaticamente pelo Sistema de Relatórios de Estorno.`;

    return NextResponse.json({ report });
  } catch (error) {
    console.error('Generate report error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
