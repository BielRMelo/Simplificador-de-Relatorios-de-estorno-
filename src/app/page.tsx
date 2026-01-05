'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, FileText, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StepIndicator } from '@/components/StepIndicator';
import { ImageUpload } from '@/components/ImageUpload';
import { PointsReview } from '@/components/PointsReview';
import { OperationForm } from '@/components/OperationForm';
import { SummaryView } from '@/components/SummaryView';
import { FinalReport } from '@/components/FinalReport';
import { AnalyzingOverlay } from '@/components/AnalyzingOverlay';
import { useReportStore } from '@/lib/store';

const STEP_LABELS = ['Upload', 'Revisão', 'Dados', 'Resumo', 'Relatório'];

export default function Home() {
  const {
    step,
    setStep,
    files,
    extractedPoints,
    setExtractedPoints,
    operationData,
    additionalInfo,
    isAnalyzing,
    setIsAnalyzing,
    summary,
    setSummary,
    setFinalReport,
    reset,
  } = useReportStore();

  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeFiles = async () => {
    if (files.length === 0) {
      setError('Adicione pelo menos um arquivo');
      return;
    }

    setError(null);
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      const imageFiles = files.filter((f) => f.type === 'image');
      const textFiles = files.filter((f) => f.type === 'text');
      
      imageFiles.forEach((f) => {
        formData.append('images', f.file);
      });
      
      textFiles.forEach((f) => {
        formData.append('texts', f.preview);
      });

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao analisar conteúdo');
      }

      setExtractedPoints(data.points);
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao analisar arquivos');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSummarize = async () => {
    const selectedPoints = extractedPoints.filter((p) => p.selected);

    if (selectedPoints.length === 0) {
      setError('Selecione pelo menos um ponto');
      return;
    }

    setError(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          points: selectedPoints,
          additionalInfo,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao gerar resumo');
      }

      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao gerar resumo');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateReport = async () => {
    if (!summary) {
      setError('Gere o resumo antes de criar o relatório');
      return;
    }

    setError(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/generate-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          operationData,
          summary,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao gerar relatório');
      }

      setFinalReport(data.report);
      setStep(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao gerar relatório');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return files.length > 0;
      case 2:
        return extractedPoints.some((p) => p.selected);
      case 3:
        return (
          operationData.nomeOperacao &&
          operationData.valorEstornado &&
          operationData.tipoEstorno &&
          additionalInfo.trim()
        );
      case 4:
        return !!summary;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (step === 1) {
      handleAnalyzeFiles();
    } else if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {isAnalyzing && <AnalyzingOverlay />}

      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Relatório de Estorno</h1>
              <p className="text-xs text-muted-foreground">Gerador automático</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={reset} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Recomeçar
          </Button>
        </div>
        <StepIndicator
          currentStep={step}
          totalSteps={5}
          labels={STEP_LABELS}
        />
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm">
            {error}
          </div>
        )}

        <div className="min-h-[400px]">
          {step === 1 && <ImageUpload />}
          {step === 2 && <PointsReview />}
          {step === 3 && <OperationForm />}
          {step === 4 && <SummaryView />}
          {step === 5 && <FinalReport />}
        </div>
      </main>

      <footer className="sticky bottom-0 bg-background/80 backdrop-blur-lg border-t">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>

          <div className="flex gap-3">
            {step === 4 && !summary && (
              <Button
                variant="secondary"
                onClick={handleSummarize}
                disabled={isAnalyzing}
                className="gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Resumir
              </Button>
            )}

            {step === 4 ? (
              <Button
                onClick={handleGenerateReport}
                disabled={!summary || isAnalyzing}
                className="gap-2"
              >
                <FileText className="w-4 h-4" />
                Preparar Relatório Final
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : step === 5 ? (
              <Button onClick={reset} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Novo Relatório
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!canProceed() || isAnalyzing}
                className="gap-2"
              >
                {step === 1 ? 'Analisar com IA' : 'Próximo'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
