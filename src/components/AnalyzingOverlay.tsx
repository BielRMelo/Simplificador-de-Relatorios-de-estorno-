'use client';

import { Loader2, Sparkles } from 'lucide-react';

export function AnalyzingOverlay() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Sparkles className="w-10 h-10 text-primary animate-pulse" />
          </div>
          <Loader2 className="w-24 h-24 text-primary animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">Analisando imagens...</h3>
          <p className="text-muted-foreground">
            A IA está extraindo os pontos-chave dos prints
          </p>
        </div>
      </div>
    </div>
  );
}
