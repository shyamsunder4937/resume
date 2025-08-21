import { useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { StepIndicator } from "@/components/StepIndicator";
import { CircularProgress } from "@/components/CircularProgress";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { RecommendationCard } from "@/components/RecommendationCard";
import { KeywordOptimizer } from "@/components/KeywordOptimizer";
import { SkillGapAnalysis } from "@/components/SkillGapAnalysis";
import { AITextSuggestions } from "@/components/AITextSuggestions";
import { IndustryInsights } from "@/components/IndustryInsights";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
    
    // Mock results with enhanced AI features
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
      ],
      keywordSuggestions: [
        { keyword: "React.js", frequency: 89, priority: "high" as const, category: "technical" as const },
        { keyword: "TypeScript", frequency: 76, priority: "high" as const, category: "technical" as const },
        { keyword: "Node.js", frequency: 67, priority: "medium" as const, category: "technical" as const },
        { keyword: "Agile Methodology", frequency: 82, priority: "medium" as const, category: "industry" as const },
        { keyword: "Team Leadership", frequency: 54, priority: "low" as const, category: "soft" as const },
        { keyword: "Problem Solving", frequency: 43, priority: "low" as const, category: "soft" as const },
      ],
      skillGapAnalysis: [
        { name: "React", hasSkill: true, importance: "critical" as const, marketDemand: 92 },
        { name: "TypeScript", hasSkill: false, importance: "critical" as const, marketDemand: 87 },
        { name: "Node.js", hasSkill: true, importance: "important" as const, marketDemand: 78 },
        { name: "Docker", hasSkill: false, importance: "important" as const, marketDemand: 65 },
        { name: "AWS", hasSkill: false, importance: "nice-to-have" as const, marketDemand: 89 },
        { name: "GraphQL", hasSkill: true, importance: "nice-to-have" as const, marketDemand: 56 },
      ],
      textSuggestions: [
        {
          section: "Professional Summary",
          original: "Experienced developer with good skills in web development.",
          improved: "Results-driven Full Stack Developer with 5+ years of expertise building scalable web applications using React, Node.js, and modern JavaScript frameworks, delivering solutions that improved user engagement by 40% and reduced load times by 60%.",
          reason: "More specific, quantified achievements, and relevant keywords",
          impact: "high" as const
        },
        {
          section: "Work Experience",
          original: "Worked on various projects using different technologies.",
          improved: "Led development of 3 high-traffic e-commerce platforms serving 100K+ users, implementing React/Redux frontend and Node.js microservices architecture, resulting in 35% increase in conversion rates and 50% reduction in page load times.",
          reason: "Specific metrics, technologies, and business impact",
          impact: "high" as const
        }
      ],
      industryInsights: {
        industry: "Software Development",
        metrics: [
          { label: "Technical Skills Coverage", value: 72, benchmark: 85, trend: "up" as const },
          { label: "Keyword Optimization", value: 64, benchmark: 78, trend: "down" as const },
          { label: "Experience Relevance", value: 88, benchmark: 80, trend: "up" as const },
        ],
        trends: [
          { skill: "AI/Machine Learning", growth: 156, demand: "rising" as const },
          { skill: "Cloud Architecture", growth: 89, demand: "rising" as const },
          { skill: "DevOps/CI-CD", growth: 67, demand: "stable" as const },
          { skill: "Cybersecurity", growth: 134, demand: "rising" as const },
        ]
      }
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

            {/* AI-Powered Analysis Tabs */}
            <Card className="p-8 shadow-card">
              <Tabs defaultValue="recommendations" className="space-y-6">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                  <TabsTrigger value="keywords">Keywords</TabsTrigger>
                  <TabsTrigger value="skills">Skills Gap</TabsTrigger>
                  <TabsTrigger value="text">AI Suggestions</TabsTrigger>
                  <TabsTrigger value="insights">Industry</TabsTrigger>
                </TabsList>
                
                <TabsContent value="recommendations" className="space-y-4">
                  <RecommendationCard
                    recommendations={analysisResults?.recommendations || []}
                    onDownloadRevised={() => {
                      toast({
                        title: "Feature coming soon!",
                        description: "Revised resume download will be available in the next update",
                      });
                    }}
                  />
                </TabsContent>
                
                <TabsContent value="keywords" className="space-y-4">
                  <KeywordOptimizer
                    suggestions={analysisResults?.keywordSuggestions || []}
                  />
                </TabsContent>
                
                <TabsContent value="skills" className="space-y-4">
                  <SkillGapAnalysis
                    skills={analysisResults?.skillGapAnalysis || []}
                  />
                </TabsContent>
                
                <TabsContent value="text" className="space-y-4">
                  <AITextSuggestions
                    suggestions={analysisResults?.textSuggestions || []}
                  />
                </TabsContent>
                
                <TabsContent value="insights" className="space-y-4">
                  <IndustryInsights
                    industry={analysisResults?.industryInsights?.industry || "Technology"}
                    metrics={analysisResults?.industryInsights?.metrics || []}
                    trends={analysisResults?.industryInsights?.trends || []}
                  />
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;