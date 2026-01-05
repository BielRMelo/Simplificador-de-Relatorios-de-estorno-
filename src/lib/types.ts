export interface ExtractedPoint {
  id: string;
  text: string;
  selected: boolean;
  category: 'problema' | 'contexto' | 'solucao';
}

export interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  name: string;
  type: 'image' | 'text';
}

export interface OperationData {
  nomeOperacao: string;
  planoContratado: string;
  valorTotalCompra: string;
  valorEstornado: string;
  tipoEstorno: 'integral' | 'parcial' | '';
}

export interface ReportState {
  step: number;
  files: UploadedFile[];
  extractedPoints: ExtractedPoint[];
  operationData: OperationData;
  additionalInfo: string;
  isAnalyzing: boolean;
  summary: string;
  finalReport: string;
}
