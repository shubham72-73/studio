"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Info, ShieldAlert, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Discrepancy {
  type: 'inconsistency' | 'contradiction' | 'data_mismatch' | 'ambiguity';
  description: string;
  documentsInvolved: string[];
  details: string;
}

interface MissingInfo {
  item: string;
  reason: string;
  suggestedSource: string;
}

interface DiscrepancyFlagsProps {
  discrepancies: Discrepancy[];
  missingInformation: MissingInfo[];
}

export function DiscrepancyFlags({ discrepancies, missingInformation }: DiscrepancyFlagsProps) {
  const hasFlags = discrepancies.length > 0 || missingInformation.length > 0;

  if (!hasFlags) {
    return (
      <Card className="h-full border-green-200 bg-green-50/30">
        <CardContent className="pt-6 flex flex-col items-center justify-center text-center space-y-2">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
            <ShieldAlert className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-bold text-green-800">No Discrepancies Found</h3>
          <p className="text-sm text-green-700/80">AI has verified all documents are consistent and complete.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {discrepancies.length > 0 && (
        <Card className="border-destructive/30 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <CardTitle className="text-lg font-bold text-destructive">Data Discrepancies</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {discrepancies.map((d, i) => (
              <div key={i} className="p-3 rounded-lg bg-destructive/5 border border-destructive/10 space-y-2 animate-in slide-in-from-right-4 duration-300">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-destructive">{d.description}</span>
                  <Badge variant="outline" className="capitalize text-[10px] py-0 border-destructive/50 text-destructive">{d.type.replace('_', ' ')}</Badge>
                </div>
                <p className="text-xs text-foreground/70 leading-relaxed">{d.details}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                   {d.documentsInvolved.map((doc, idx) => (
                     <Badge key={idx} variant="secondary" className="text-[10px] px-1 bg-destructive/10 text-destructive border-none">{doc}</Badge>
                   ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {missingInformation.length > 0 && (
        <Card className="border-accent/30 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-accent" />
              <CardTitle className="text-lg font-bold text-accent">Missing Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {missingInformation.map((m, i) => (
              <div key={i} className="p-3 rounded-lg bg-accent/5 border border-accent/10 space-y-1 animate-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-2 text-accent">
                  <Info className="h-4 w-4" />
                  <span className="text-sm font-bold">{m.item}</span>
                </div>
                <p className="text-xs text-foreground/70">{m.reason}</p>
                {m.suggestedSource && (
                  <div className="text-[10px] text-accent/80 font-medium">
                    Try checking: <span className="underline">{m.suggestedSource}</span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
