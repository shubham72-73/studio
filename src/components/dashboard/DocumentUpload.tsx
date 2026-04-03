"use client"

import { useState, useRef } from 'react';
import { Upload, FileText, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface Document {
  id: string;
  name: string;
  type: string;
  content: string;
}

interface DocumentUploadProps {
  onProcess: (docs: Document[]) => void;
  isProcessing: boolean;
}

export function DocumentUpload({ onProcess, isProcessing }: DocumentUploadProps) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        const newDoc: Document = {
          id: Math.random().toString(36).substring(7),
          name: file.name,
          type: file.type || 'text/plain',
          content: content || `Sample content for ${file.name}`,
        };
        setDocuments(prev => [...prev, newDoc]);
      };
      // For the sake of extraction we read as text. In real app we would use a server-side PDF parser.
      reader.readAsText(file);
    });
  };

  const removeDoc = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const startProcessing = () => {
    if (documents.length === 0) return;
    onProcess(documents);
  };

  return (
    <Card className="w-full shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Upload className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Document Upload</CardTitle>
        </div>
        <CardDescription>
          Upload insurance forms, medical bills, or prescriptions for analysis.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div 
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors",
            "hover:bg-primary/5 hover:border-primary",
            "border-muted-foreground/20"
          )}
        >
          <input 
            type="file" 
            multiple 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileChange}
            accept=".txt,.csv,.json,.pdf" 
          />
          <div className="p-4 rounded-full bg-primary/10 mb-4">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          <p className="text-sm font-medium">Click to upload or drag and drop</p>
          <p className="text-xs text-muted-foreground mt-1">PDF, TXT, or JSON (Max 10MB per file)</p>
        </div>

        {documents.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Selected Documents ({documents.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {documents.map(doc => (
                <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30 group animate-in slide-in-from-bottom-2 duration-200">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <FileText className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm truncate font-medium">{doc.name}</span>
                  </div>
                  <button 
                    onClick={() => removeDoc(doc.id)}
                    className="p-1 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <Button 
          className="w-full h-12 text-base font-semibold" 
          disabled={documents.length === 0 || isProcessing}
          onClick={startProcessing}
        >
          {isProcessing ? 'Processing...' : 'Process Claim Analysis'}
        </Button>
      </CardContent>
    </Card>
  );
}
