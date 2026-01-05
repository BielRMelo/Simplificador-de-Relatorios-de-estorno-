'use client';

import { create } from 'zustand';
import { ReportState, UploadedFile, ExtractedPoint, OperationData } from './types';

interface ReportStore extends ReportState {
  setStep: (step: number) => void;
  addFiles: (files: UploadedFile[]) => void;
  removeFile: (id: string) => void;
  setExtractedPoints: (points: ExtractedPoint[]) => void;
  togglePointSelection: (id: string) => void;
  setOperationData: (data: Partial<OperationData>) => void;
  setAdditionalInfo: (info: string) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setSummary: (summary: string) => void;
  setFinalReport: (report: string) => void;
  reset: () => void;
}

const initialState: ReportState = {
  step: 1,
  files: [],
  extractedPoints: [],
  operationData: {
    nomeOperacao: '',
    planoContratado: '',
    valorTotalCompra: '',
    valorEstornado: '',
    tipoEstorno: '',
  },
  additionalInfo: '',
  isAnalyzing: false,
  summary: '',
  finalReport: '',
};

export const useReportStore = create<ReportStore>((set) => ({
  ...initialState,
  
  setStep: (step) => set({ step }),
  
  addFiles: (files) => set((state) => ({ 
    files: [...state.files, ...files] 
  })),
  
  removeFile: (id) => set((state) => ({
    files: state.files.filter((f) => f.id !== id)
  })),
  
  setExtractedPoints: (points) => set({ extractedPoints: points }),
  
  togglePointSelection: (id) => set((state) => ({
    extractedPoints: state.extractedPoints.map((point) =>
      point.id === id ? { ...point, selected: !point.selected } : point
    )
  })),
  
  setOperationData: (data) => set((state) => ({
    operationData: { ...state.operationData, ...data }
  })),
  
  setAdditionalInfo: (info) => set({ additionalInfo: info }),
  
  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  
  setSummary: (summary) => set({ summary }),
  
  setFinalReport: (report) => set({ finalReport: report }),
  
  reset: () => set(initialState),
}));
