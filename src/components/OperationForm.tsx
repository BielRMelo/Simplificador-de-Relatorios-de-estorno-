'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useReportStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function OperationForm() {
  const { operationData, setOperationData, additionalInfo, setAdditionalInfo } =
    useReportStore();

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Dados da Operação</h2>
        <p className="text-muted-foreground">
          Preencha as informações do estorno
        </p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="nomeOperacao">Nome da Operação / Projeto</Label>
              <Input
                id="nomeOperacao"
                placeholder="Ex: Alpha CRM"
                value={operationData.nomeOperacao}
                onChange={(e) =>
                  setOperationData({ nomeOperacao: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="planoContratado">Plano Contratado</Label>
              <Input
                id="planoContratado"
                placeholder="Ex: Premium Anual"
                value={operationData.planoContratado}
                onChange={(e) =>
                  setOperationData({ planoContratado: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="valorTotal">Valor Total da Compra</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  R$
                </span>
                <Input
                  id="valorTotal"
                  placeholder="0,00"
                  className="pl-10"
                  value={operationData.valorTotalCompra}
                  onChange={(e) =>
                    setOperationData({ valorTotalCompra: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="valorEstornado">Valor a Ser Estornado</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  R$
                </span>
                <Input
                  id="valorEstornado"
                  placeholder="0,00"
                  className="pl-10"
                  value={operationData.valorEstornado}
                  onChange={(e) =>
                    setOperationData({ valorEstornado: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Tipo de Estorno</Label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setOperationData({ tipoEstorno: 'integral' })}
                className={cn(
                  'flex-1 py-3 px-4 rounded-xl border-2 transition-all duration-200 font-medium',
                  operationData.tipoEstorno === 'integral'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-primary/50'
                )}
              >
                Integral
              </button>
              <button
                type="button"
                onClick={() => setOperationData({ tipoEstorno: 'parcial' })}
                className={cn(
                  'flex-1 py-3 px-4 rounded-xl border-2 transition-all duration-200 font-medium',
                  operationData.tipoEstorno === 'parcial'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-primary/50'
                )}
              >
                Parcial
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-amber-200 bg-amber-50/50">
        <CardContent className="p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label htmlFor="additionalInfo" className="text-base font-semibold">
                Informações Adicionais
              </Label>
              <span className="text-xs text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                Obrigatório
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Adicione qualquer informação relevante que não foi capturada nos prints
            </p>
            <Textarea
              id="additionalInfo"
              placeholder="Descreva informações adicionais importantes para o relatório..."
              className="min-h-[120px] resize-none"
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
