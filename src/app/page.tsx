"use client"

import { useState } from 'react';
import { Shield, Brain, Activity, Clock, LogOut, LayoutDashboard, Settings, FileText, Bell } from 'lucide-react';
import { DocumentUpload, Document } from '@/components/dashboard/DocumentUpload';
import { SummaryCard } from '@/components/dashboard/SummaryCard';
import { ExtractedDetails } from '@/components/dashboard/ExtractedDetails';
import { DiscrepancyFlags } from '@/components/dashboard/DiscrepancyFlags';
import { ProcessingStatus } from '@/components/dashboard/ProcessingStatus';
import { Badge } from '@/components/ui/badge';
import { generateClaimSummary } from '@/ai/flows/generate-claim-summary-flow';
import { extractClaimDetails, ExtractClaimDetailsOutput } from '@/ai/flows/extract-claim-details-flow';
import { detectClaimDiscrepancies, DetectClaimDiscrepanciesOutput } from '@/ai/flows/detect-claim-discrepancies-flow';

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  
  const [results, setResults] = useState<{
    summary: string | null;
    details: ExtractClaimDetailsOutput | null;
    discrepancies: DetectClaimDiscrepanciesOutput | null;
  }>({
    summary: null,
    details: null,
    discrepancies: null,
  });

  const handleProcessDocuments = async (docs: Document[]) => {
    setIsProcessing(true);
    setProcessProgress(10);
    setStatusText("Reading documents...");

    try {
      const flowDocs = docs.map(d => ({ name: d.name, content: d.content }));
      
      // Step 1: Summary
      setProcessProgress(30);
      setStatusText("Generating claim summary...");
      const summary = await generateClaimSummary({ documents: flowDocs });
      
      // Step 2: Extraction (using the first document or concatenated content)
      setProcessProgress(60);
      setStatusText("Extracting key details...");
      const details = await extractClaimDetails({ 
        documentContent: docs.map(d => `--- ${d.name} ---\n${d.content}`).join("\n\n") 
      });

      // Step 3: Discrepancies
      setProcessProgress(90);
      setStatusText("Performing gap analysis...");
      const discrepancies = await detectClaimDiscrepancies({ 
        documents: docs.map(d => ({ type: d.name, content: d.content })) 
      });

      setResults({ summary, details, discrepancies });
      setProcessProgress(100);
      setStatusText("Analysis complete");
      
      setTimeout(() => setIsProcessing(false), 500);
    } catch (error) {
      console.error("AI Analysis Failed:", error);
      setStatusText("Analysis failed. Please check document contents.");
      setTimeout(() => setIsProcessing(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex bg-background font-body">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden lg:flex flex-col p-6 space-y-8">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Shield className="text-white h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">ClaimAssist</h1>
            <span className="text-[10px] text-muted-foreground font-semibold tracking-tighter">AI AGENT V1.0</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-3 mb-2">Main Menu</div>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-semibold">
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <FileText className="h-4 w-4" />
            Cases
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <Activity className="h-4 w-4" />
            Analytics
          </a>
          <div className="pt-6 text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-3 mb-2">System</div>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <Settings className="h-4 w-4" />
            Settings
          </a>
        </nav>

        <div className="pt-auto border-t pt-6">
          <button className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-destructive transition-all w-full">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">Claim Processing</h2>
            <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">Active Session</Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground border-r pr-4">
              <Clock className="h-4 w-4" />
              Last sync: 2 min ago
            </div>
            <button className="p-2 relative rounded-full hover:bg-muted transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-accent rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-2 ml-2">
              <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-accent/20">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Top Section: Upload & Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                {isProcessing ? (
                  <ProcessingStatus progress={processProgress} statusText={statusText} />
                ) : (
                  <DocumentUpload onProcess={handleProcessDocuments} isProcessing={isProcessing} />
                )}
              </div>
              
              <div className="lg:col-span-5 h-full">
                {results.summary ? (
                  <SummaryCard summary={results.summary} />
                ) : (
                  <div className="h-full border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 text-center bg-white/50 space-y-4">
                    <div className="p-4 bg-muted rounded-full">
                      <Brain className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground max-w-[240px]">
                      Upload documents to generate an automated claim summary and AI insights.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Section: Details & Flags */}
            {results.details && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="lg:col-span-7">
                  <ExtractedDetails details={results.details} />
                </div>
                <div className="lg:col-span-5">
                  <DiscrepancyFlags 
                    discrepancies={results.discrepancies?.discrepancies || []} 
                    missingInformation={results.discrepancies?.missingInformation || []} 
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
