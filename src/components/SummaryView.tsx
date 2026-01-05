'use client';

import { FileText, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useReportStore } from '@/lib/store';

export function SummaryView() {
  const { operationData, extractedPoints, additionalInfo, summary } =
    useReportStore();

  const selectedPoints = extractedPoints.filter((p) => p.selected);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Resumo</h2>
        <p className="text-muted-foreground">
          Revise as informações antes de gerar o relatório final
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Dados da Operação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Operação</p>
                <p className="font-medium">
                  {operationData.nomeOperacao || '—'}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Plano</p>
                <p className="font-medium">
                  {operationData.planoContratado || '—'}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Valor Total</p>
                <p className="font-medium">
                  R$ {operationData.valorTotalCompra || '0,00'}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Valor Estorno</p>
                <p className="font-medium text-red-600">
                  R$ {operationData.valorEstornado || '0,00'}
                </p>
              </div>
            </div>
            <div className="pt-2">
              <p className="text-muted-foreground text-sm mb-2">
                Tipo de Estorno
              </p>
              <Badge
                variant={
                  operationData.tipoEstorno === 'integral'
                    ? 'default'
                    : 'secondary'
                }
              >
                {operationData.tipoEstorno === 'integral'
                  ? 'Estorno Integral'
                  : operationData.tipoEstorno === 'parcial'
                  ? 'Estorno Parcial'
                  : 'Não definido'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Pontos Selecionados ({selectedPoints.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedPoints.length > 0 ? (
              <ul className="space-y-3">
                {selectedPoints.map((point, index) => (
                  <li key={point.id} className="flex gap-3 text-sm">
                    <span className="text-muted-foreground font-mono">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span>{point.text}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-sm">
                Nenhum ponto selecionado
              </p>
            )}
          </CardContent>
        </Card>

        {additionalInfo && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Informações Adicionais</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{additionalInfo}</p>
            </CardContent>
          </Card>
        )}

        {summary && (
          <>
            <Separator />
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Resumo Gerado pela IA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {summary}
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
