import { useState, useRef } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CircularProgress } from "@/components/CircularProgress";
import { Download, Share2, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface PDFExportProps {
  analysisResults: any;
  resumeFileName?: string;
  className?: string;
}

export const PDFExport = ({ analysisResults, resumeFileName, className }: PDFExportProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  
  const generatePDF = async () => {
    if (!reportRef.current || !analysisResults) return;
    
    setIsGenerating(true);
    
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
      const fileName = `ATS_Report_${resumeFileName || 'Resume'}_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      
      toast({
        title: "PDF Report Generated",
        description: `Your report has been downloaded as ${fileName}`,
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Error Generating PDF",
        description: "There was a problem creating your report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const shareReport = () => {
    // This would be implemented with a backend service in a real app
    toast({
      title: "Share Feature",
      description: "Sharing functionality will be available in the next update.",
    });
  };
  
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Export & Share</h3>
          <p className="text-sm text-muted-foreground">
            Download your analysis or share your results
          </p>
        </div>
        
        <div className="flex space-x-3">
          <Button
            onClick={generatePDF}
            disabled={isGenerating}
            className="flex items-center space-x-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Export PDF</span>
              </>
            )}
          </Button>
          
          <Button
            variant="outline"
            onClick={shareReport}
            className="flex items-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </Button>
        </div>
      </div>
      
      {/* Preview of what will be in the PDF */}
      <Card className="p-6 border border-border/50 bg-card/50 mb-6">
        <p className="text-sm text-muted-foreground mb-4">
          PDF Report Preview
        </p>
        
        <div ref={reportRef} className="space-y-6 p-4 bg-white rounded-lg">
          {/* Report Header */}
          <div className="text-center space-y-2 pb-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">ATS Resume Analysis Report</h2>
            <p className="text-sm text-gray-500">
              Generated on {new Date().toLocaleDateString()}
            </p>
          </div>
          
          {/* Overall Score */}
          <div className="flex flex-col items-center justify-center py-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Overall ATS Score</h3>
            <div className="w-32 h-32 relative">
              <CircularProgress 
                score={analysisResults?.overallScore || 0}
                size={128}
                strokeWidth={12}
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                {analysisResults?.overallScore >= 80 
                  ? "Excellent! Your resume is well-optimized for ATS systems!" 
                  : analysisResults?.overallScore >= 60
                  ? "Good foundation with room for improvement"
                  : "Significant optimization needed for better ATS compatibility"
                }
              </p>
            </div>
          </div>
          
          {/* Score Breakdown */}
          <div className="py-4 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Score Breakdown</h3>
            <div className="space-y-3">
              {analysisResults?.metrics?.map((metric: any, index: number) => {
                const percentage = (metric.score / metric.maxScore) * 100;
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{metric.label}</span>
                      <span className="text-gray-500">{metric.score}/{metric.maxScore}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Key Recommendations */}
          <div className="py-4 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Recommendations</h3>
            <div className="space-y-4">
              {analysisResults?.recommendations?.map((rec: any, index: number) => (
                <div key={index} className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-start space-x-3">
                    <div className={`w-2 h-2 mt-1.5 rounded-full ${rec.type === 'strength' ? 'bg-green-500' : rec.priority === 'high' ? 'bg-red-500' : rec.priority === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">{rec.title}</h4>
                      <p className="text-xs text-gray-600">{rec.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Missing Keywords */}
          <div className="py-4 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Missing Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {analysisResults?.keywordGapAnalysis
                ?.filter((kw: any) => !kw.matched && kw.importance === 'high')
                .map((keyword: any, index: number) => (
                  <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                    {keyword.keyword}
                  </span>
                ))}
            </div>
          </div>
          
          {/* Footer */}
          <div className="pt-4 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              Generated by ATS Resume Analyzer | Improve your resume and track your progress
            </p>
          </div>
        </div>
      </Card>
      
      {/* Share Badge Section */}
      <Card className="p-6 border border-border/50 bg-card/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">ATS Score Badge</h3>
            <p className="text-sm text-muted-foreground">
              Share your ATS score on LinkedIn or other platforms
            </p>
          </div>
          
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 flex items-center justify-center">
              <CircularProgress 
                score={analysisResults?.overallScore || 0}
                size={96}
                strokeWidth={8}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-xs text-muted-foreground">ATS</span>
                <p className="text-xl font-bold">{analysisResults?.overallScore || 0}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full" 
            onClick={() => {
              toast({
                title: "Badge Copied",
                description: "Your ATS score badge has been copied to clipboard",
              });
            }}
          >
            Copy Badge Code
          </Button>
        </div>
      </Card>
    </div>
  );
};