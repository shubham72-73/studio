"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Quote } from "lucide-react";

interface SummaryCardProps {
  summary: string;
}

export function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <Card className="h-full border-l-4 border-l-primary shadow-sm overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-bold">Claim Summary</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative p-4 bg-primary/5 rounded-lg border border-primary/10 italic text-foreground/80 leading-relaxed text-sm">
          <Quote className="absolute -top-2 -left-2 h-6 w-6 text-primary/20" />
          {summary}
        </div>
      </CardContent>
    </Card>
  );
}
