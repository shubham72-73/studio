"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Calendar, Tag, AlertCircle, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExtractedDetailsProps {
  details: {
    claimantName: string | null;
    incidentDate: string | null;
    claimDate: string | null;
    claimType: string | null;
    incidentDescription: string | null;
  };
}

export function ExtractedDetails({ details }: ExtractedDetailsProps) {
  const detailItems = [
    { label: 'Claimant Name', value: details.claimantName, icon: User },
    { label: 'Incident Date', value: details.incidentDate, icon: Calendar },
    { label: 'Filing Date', value: details.claimDate, icon: Calendar },
    { label: 'Claim Type', value: details.claimType, icon: Tag },
  ];

  return (
    <Card className="h-full shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-bold">Key Information</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {detailItems.map((item, idx) => (
            <div key={idx} className="space-y-1 p-3 rounded-lg bg-muted/30 border border-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground">
                <item.icon className="h-3.5 w-3.5" />
                <span className="text-xs font-semibold uppercase tracking-wider">{item.label}</span>
              </div>
              <p className="text-sm font-bold text-foreground truncate">
                {item.value || <span className="text-destructive font-normal italic">Not Found</span>}
              </p>
            </div>
          ))}
        </div>
        
        {details.incidentDescription && (
          <div className="mt-4 p-4 rounded-lg bg-muted/30 border border-muted/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <AlertCircle className="h-3.5 w-3.5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Incident Details</span>
            </div>
            <p className="text-sm text-foreground leading-snug">
              {details.incidentDescription}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
