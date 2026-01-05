'use client';

import { Copy, Check, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useReportStore } from '@/lib/store';

export function FinalReport() {
  const { finalReport } = useReportStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(finalReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Relatório Final</h2>
        <p className="text-muted-foreground">
          Copie o texto abaixo para usar no seu documento
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-lg">
            Relatório de Solicitação de Estorno
          </CardTitle>
          <Button
            variant={copied ? 'default' : 'outline'}
            size="sm"
            onClick={handleCopy}
            className="gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar
              </>
            )}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="bg-muted/50 rounded-xl p-6 font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {finalReport || 'O relatório será gerado aqui...'}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
