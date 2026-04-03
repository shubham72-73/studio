"use client"

import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

interface ProcessingStatusProps {
  progress: number;
  statusText: string;
}

export function ProcessingStatus({ progress, statusText }: ProcessingStatusProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 bg-white rounded-lg border shadow-sm animate-in fade-in zoom-in duration-300">
      <div className="relative">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-primary">
          {progress}%
        </span>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground">Analyzing Documents</h3>
        <p className="text-sm text-muted-foreground">{statusText}</p>
      </div>
      <Progress value={progress} className="w-full max-w-xs h-2" />
    </div>
  );
}
