import { useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { StepIndicator } from "@/components/StepIndicator";
import { CircularProgress } from "@/components/CircularProgress";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { RecommendationCard } from "@/components/RecommendationCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Target, Sparkles, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleResumeUpload = (file: File) => {
    setResumeFile(file);
    toast({
      title: "Resume uploaded successfully",
      description: `${file.name} is ready for analysis`,
    });
  };

  const analyzeResume = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      toast({
        title: "Missing information",
        description: "Please upload a resume and enter a job description",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate API call - In real implementation, you would send to your API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock results
    const mockResults = {
      overallScore: 78,
      metrics: [
        { label: "Keyword Match", score: 18, maxScore: 25 },
        { label: "Skills Alignment", score: 21, maxScore: 25 },
        { label: "Format Quality", score: 22, maxScore: 25 },
        { label: "Readability", score: 17, maxScore: 25 },
      ],
      recommendations: [
        {
          type: "strength" as const,
          title: "Strong Technical Skills Section",
          description: "Your technical skills are well-organized and relevant to the position."
        },
        {
          type: "strength" as const,
          title: "Quantified Achievements",
          description: "Good use of metrics and numbers to demonstrate impact."
        },
        {
          type: "improvement" as const,
          title: "Missing Key Technologies",
          description: "Consider adding React, TypeScript, and Node.js to match job requirements.",
          priority: "high" as const
        },
        {
          type: "improvement" as const,
          title: "Optimize for ATS Keywords",
          description: "Include more industry-specific keywords from the job description.",
          priority: "medium" as const
        },
        {
          type: "improvement" as const,
          title: "Improve Summary Section",
          description: "Add a professional summary that highlights your relevant experience.",
          priority: "low" as const
        }
      ]
    };

    setAnalysisResults(mockResults);
    setCurrentStep(2);
    setIsAnalyzing(false);
    
    toast({
      title: "Analysis complete!",
      description: "Your ATS score and recommendations are ready",
    });
  };

  const resetAnalysis = () => {
    setCurrentStep(1);
    setResumeFile(null);
    setJobDescription("");
    setAnalysisResults(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">ATS Resume Analyzer</h1>
                <p className="text-sm text-muted-foreground">Optimize your resume for success</p>
              </div>
            </div>
            
            {currentStep === 2 && (
              <Button onClick={resetAnalysis} variant="outline">
                New Analysis
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} className="mb-12" />

        {currentStep === 1 ? (
          /* Step 1: Upload */
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Let's Analyze Your Resume
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Upload your resume and paste the job description to get a comprehensive 
                ATS compatibility score with actionable recommendations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Resume Upload */}
              <Card className="p-6 shadow-card">
                <div className="flex items-center space-x-3 mb-4">
                  <Target className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold">Upload Resume</h3>
                </div>
                <FileUploader
                  title="Choose your resume"
                  description="Upload PDF or DOC file (max 10MB)"
                  accept=".pdf,.doc,.docx"
                  onFileSelect={handleResumeUpload}
                />
              </Card>

              {/* Job Description */}
              <Card className="p-6 shadow-card">
                <div className="flex items-center space-x-3 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold">Job Description</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Paste the complete job description to analyze compatibility
                  </p>
                  <Textarea
                    placeholder="Paste the job description here..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="min-h-[200px] resize-none"
                  />
                </div>
              </Card>
            </div>

            {/* Analyze Button */}
            <div className="text-center">
              <Button
                onClick={analyzeResume}
                disabled={!resumeFile || !jobDescription.trim() || isAnalyzing}
                size="lg"
                className="shadow-card"
              >
                {isAnalyzing ? (
                  "Analyzing..."
                ) : (
                  <>
                    Analyze Resume
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          /* Step 2: Results */
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Your ATS Score Results
              </h2>
              <p className="text-lg text-muted-foreground">
                Here's how your resume performs against ATS systems
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Score Display */}
              <Card className="p-8 text-center shadow-card bg-gradient-card">
                <h3 className="text-xl font-semibold mb-6">Overall ATS Score</h3>
                <CircularProgress 
                  score={analysisResults?.overallScore || 0}
                  size={160}
                  strokeWidth={12}
                />
                <p className="text-sm text-muted-foreground mt-4">
                  {analysisResults?.overallScore >= 80 
                    ? "Your resume is well-optimized for ATS systems!" 
                    : analysisResults?.overallScore >= 60
                    ? "Good foundation with room for improvement"
                    : "Significant optimization needed for better ATS compatibility"
                  }
                </p>
              </Card>

              {/* Score Breakdown */}
              <Card className="p-8 shadow-card">
                <ScoreBreakdown metrics={analysisResults?.metrics || []} />
              </Card>

              {/* Quick Stats */}
              <Card className="p-8 shadow-card">
                <h3 className="text-lg font-semibold mb-4">Quick Insights</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="text-sm font-medium">Strengths Found</span>
                    <span className="text-lg font-bold text-success">
                      {analysisResults?.recommendations?.filter((r: any) => r.type === "strength").length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="text-sm font-medium">Areas to Improve</span>
                    <span className="text-lg font-bold text-warning">
                      {analysisResults?.recommendations?.filter((r: any) => r.type === "improvement").length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="text-sm font-medium">High Priority</span>
                    <span className="text-lg font-bold text-destructive">
                      {analysisResults?.recommendations?.filter((r: any) => r.priority === "high").length || 0}
                    </span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recommendations */}
            <Card className="p-8 shadow-card">
              <RecommendationCard
                recommendations={analysisResults?.recommendations || []}
                onDownloadRevised={() => {
                  toast({
                    title: "Feature coming soon!",
                    description: "Revised resume download will be available in the next update",
                  });
                }}
              />
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;