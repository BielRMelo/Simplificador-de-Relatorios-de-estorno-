'use client';

import { useCallback } from 'react';
import { Upload, X, Image as ImageIcon, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useReportStore } from '@/lib/store';
import { UploadedFile } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ImageUpload() {
  const { files, addFiles, removeFile } = useReportStore();

  const processFiles = useCallback(
    async (inputFiles: FileList | File[]) => {
      const fileArray = Array.from(inputFiles);
      const newFiles: UploadedFile[] = [];

      for (const file of fileArray) {
        const isImage = file.type.startsWith('image/');
        const isText = file.type === 'text/plain' || file.name.endsWith('.txt');

        if (isImage || isText) {
          let preview = '';
          
          if (isImage) {
            preview = URL.createObjectURL(file);
          } else if (isText) {
            preview = await file.text();
          }

          newFiles.push({
            id: crypto.randomUUID(),
            file,
            preview,
            name: file.name,
            type: isImage ? 'image' : 'text',
          });
        }
      }

      if (newFiles.length > 0) {
        addFiles(newFiles);
      }
    },
    [addFiles]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputFiles = e.target.files;
      if (!inputFiles) return;
      processFiles(inputFiles);
      e.target.value = '';
    },
    [processFiles]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const inputFiles = e.dataTransfer.files;
      if (!inputFiles) return;
      processFiles(inputFiles);
    },
    [processFiles]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const imageFiles = files.filter((f) => f.type === 'image');
  const textFiles = files.filter((f) => f.type === 'text');

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Upload de Arquivos</h2>
        <p className="text-muted-foreground">
          Arraste imagens ou arquivos de texto com o conteúdo da conversa
        </p>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-8 transition-all duration-200',
          'hover:border-primary hover:bg-primary/5 cursor-pointer',
          'flex flex-col items-center justify-center min-h-[200px]'
        )}
      >
        <input
          type="file"
          accept="image/*,.txt,text/plain"
          multiple
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-4 pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-medium">Clique ou arraste arquivos aqui</p>
            <p className="text-sm text-muted-foreground mt-1">
              Imagens (PNG, JPG, WEBP) ou Texto (.txt)
            </p>
          </div>
        </div>
      </div>

      {imageFiles.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-muted-foreground" />
            <h3 className="font-semibold text-lg">
              Imagens ({imageFiles.length})
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {imageFiles.map((file) => (
              <Card
                key={file.id}
                className="relative group overflow-hidden aspect-square"
              >
                <img
                  src={file.preview}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    variant="destructive"
                    size="icon"
                    className="w-8 h-8"
                    onClick={() => removeFile(file.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                  <p className="text-white text-xs truncate">{file.name}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {textFiles.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-muted-foreground" />
            <h3 className="font-semibold text-lg">
              Arquivos de Texto ({textFiles.length})
            </h3>
          </div>
          <div className="space-y-3">
            {textFiles.map((file) => (
              <Card key={file.id} className="relative group">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="font-medium text-sm">{file.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeFile(file.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 max-h-32 overflow-y-auto">
                    <p className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                      {file.preview.slice(0, 500)}
                      {file.preview.length > 500 && '...'}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {files.length === 0 && (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          <Upload className="w-5 h-5 mr-2" />
          <span>Nenhum arquivo selecionado</span>
        </div>
      )}
    </div>
  );
}
