'use client';

import { Check, X, AlertCircle, MessageSquare, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { useReportStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const categoryConfig: Record<string, { label: string; icon: typeof AlertCircle; color: string }> = {
  problema: {
    label: 'Problema',
    icon: AlertCircle,
    color: 'bg-red-100 text-red-700 border-red-200',
  },
  contexto: {
    label: 'Contexto',
    icon: MessageSquare,
    color: 'bg-blue-100 text-blue-700 border-blue-200',
  },
  solucao: {
    label: 'Solução',
    icon: Target,
    color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  },
};

export function PointsReview() {
  const { extractedPoints, togglePointSelection } = useReportStore();

  const selectedCount = extractedPoints.filter((p) => p.selected).length;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Revisão dos Pontos</h2>
        <p className="text-muted-foreground">
          Selecione os pontos relevantes extraídos pela IA
        </p>
      </div>

      <div className="flex items-center justify-between px-1">
        <Badge variant="secondary" className="text-sm">
          {selectedCount} de {extractedPoints.length} selecionados
        </Badge>
        <div className="flex gap-2">
          <button
            onClick={() => extractedPoints.forEach((p) => !p.selected && togglePointSelection(p.id))}
            className="text-sm text-primary hover:underline"
          >
            Selecionar todos
          </button>
          <span className="text-muted-foreground">|</span>
          <button
            onClick={() => extractedPoints.forEach((p) => p.selected && togglePointSelection(p.id))}
            className="text-sm text-muted-foreground hover:underline"
          >
            Limpar seleção
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {extractedPoints.map((point) => {
          const config = categoryConfig[point.category] || categoryConfig.contexto;
          const Icon = config.icon;

          return (
            <Card
              key={point.id}
              className={cn(
                'transition-all duration-200 cursor-pointer',
                point.selected
                  ? 'ring-2 ring-primary bg-primary/5'
                  : 'hover:bg-muted/50'
              )}
              onClick={() => togglePointSelection(point.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={point.selected}
                    className="mt-1"
                    onClick={(e) => e.stopPropagation()}
                    onCheckedChange={() => togglePointSelection(point.id)}
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={cn('text-xs', config.color)}
                      >
                        <Icon className="w-3 h-3 mr-1" />
                        {config.label}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed">{point.text}</p>
                  </div>
                  <div
                    className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0',
                      point.selected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {point.selected ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <X className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {extractedPoints.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Nenhum ponto extraído ainda</p>
        </div>
      )}
    </div>
  );
}
