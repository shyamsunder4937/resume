import { useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { StepIndicator } from "@/components/StepIndicator";
import { CircularProgress } from "@/components/CircularProgress";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { RecommendationCard } from "@/components/RecommendationCard";
import { KeywordOptimizer } from "@/components/KeywordOptimizer";
import { KeywordGapAnalyzer } from "@/components/KeywordGapAnalyzer";
import { SkillGapAnalysis } from "@/components/SkillGapAnalysis";
import { AITextSuggestions } from "@/components/AITextSuggestions";
import { ProgressTracker } from "@/components/ProgressTracker";
import { PDFExport } from "@/components/PDFExport";
import { AIResumeRewriter } from "@/components/AIResumeRewriter";
import { JobMatchPercentage } from "@/components/JobMatchPercentage";
import { FormattingScanner } from "@/components/FormattingScanner";
import { CareerInsightsPanel } from "@/components/CareerInsightsPanel";
import { BenchmarkingComponent } from "@/components/BenchmarkingComponent";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Target, Sparkles, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { IndustryInsights } from "@/components/IndustryInsights";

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
      keywordGapAnalysis: [
        { keyword: "React", matched: true, importance: "high", category: "technical" },
        { keyword: "TypeScript", matched: true, importance: "high", category: "technical" },
        { keyword: "Node.js", matched: false, importance: "high", category: "technical" },
        { keyword: "AWS", matched: false, importance: "medium", category: "technical" },
        { keyword: "Docker", matched: false, importance: "medium", category: "technical" },
        { keyword: "CI/CD", matched: true, importance: "medium", category: "technical" },
        { keyword: "Team Leadership", matched: true, importance: "medium", category: "soft" },
        { keyword: "Agile", matched: true, importance: "high", category: "industry" },
        { keyword: "Scrum", matched: false, importance: "medium", category: "industry" },
        { keyword: "Problem Solving", matched: true, importance: "medium", category: "soft" },
        { keyword: "Communication", matched: true, importance: "medium", category: "soft" },
        { keyword: "Project Management", matched: false, importance: "low", category: "soft" },
        { keyword: "REST API", matched: true, importance: "high", category: "technical" },
        { keyword: "GraphQL", matched: false, importance: "low", category: "technical" },
        { keyword: "MongoDB", matched: true, importance: "medium", category: "technical" },
        { keyword: "PostgreSQL", matched: false, importance: "medium", category: "technical" },
        { keyword: "Microservices", matched: false, importance: "medium", category: "technical" },
        { keyword: "DevOps", matched: false, importance: "medium", category: "technical" },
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
      <header className="glass-card sticky top-0 z-50 shadow-card">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-primary rounded-xl shadow-card hover-scale">
                <Brain className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">
                  ATS Resume Analyzer
                </h1>
                <p className="text-base text-muted-foreground">
                  AI-powered resume optimization for modern careers
                </p>
              </div>
            </div>
            
            {currentStep === 2 && (
              <Button 
                onClick={resetAnalysis} 
                variant="outline" 
                className="hover-lift border-2"
              >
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
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Let's Analyze Your Resume
                </h2>
                <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Upload your resume and paste the job description to get a comprehensive 
                ATS compatibility score with AI-powered actionable recommendations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Resume Upload */}
              <Card className="professional-card p-8 hover-lift group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-gradient-primary rounded-xl shadow-soft group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">Upload Resume</h3>
                    <p className="text-sm text-muted-foreground">Step 1 of 2</p>
                  </div>
                </div>
                <FileUploader
                  title="Choose your resume"
                  description="Upload PDF or DOC file (max 10MB)"
                  accept=".pdf,.doc,.docx"
                  onFileSelect={handleResumeUpload}
                />
              </Card>

              {/* Job Description */}
              <Card className="professional-card p-8 hover-lift group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-gradient-primary rounded-xl shadow-soft group-hover:scale-110 transition-transform duration-300">
                    <Sparkles className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">Job Description</h3>
                    <p className="text-sm text-muted-foreground">Step 2 of 2</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <p className="text-base text-muted-foreground">
                    Paste the complete job description to analyze compatibility
                  </p>
                  <Textarea
                    placeholder="Paste the job description here..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="min-h-[240px] resize-none rounded-xl border-2 focus:border-primary transition-all duration-300 text-base bg-card/50"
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
                className="professional-button px-12 py-6 text-lg font-semibold rounded-xl hover-scale disabled:hover:scale-100 shadow-card"
              >
                {isAnalyzing ? (
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                    <span>Analyzing with AI...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <span>Analyze Resume</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </Button>
            </div>
          </div>
        ) : (
          /* Step 2: Results */
          <div className="space-y-12">
            <div className="text-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Your ATS Score Results
                </h2>
                <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Here's how your resume performs against modern ATS systems with AI-powered insights
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Score Display */}
              <Card className="professional-card p-10 text-center hover-lift relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-hero opacity-50"></div>
                <div className="relative">
                  <h3 className="text-2xl font-bold mb-8 text-foreground">Overall ATS Score</h3>
                  <CircularProgress 
                    score={analysisResults?.overallScore || 0}
                    size={180}
                    strokeWidth={14}
                  />
                  <div className="mt-6 p-4 bg-card/80 backdrop-blur-sm rounded-xl border border-border/50">
                    <p className="text-base text-muted-foreground font-medium">
                      {analysisResults?.overallScore >= 80 
                        ? "🎉 Excellent! Your resume is well-optimized for ATS systems!" 
                        : analysisResults?.overallScore >= 60
                        ? "👍 Good foundation with room for improvement"
                        : "⚡ Significant optimization needed for better ATS compatibility"
                      }
                    </p>
                  </div>
                </div>
              </Card>

              {/* Score Breakdown */}
              <Card className="professional-card p-10 hover-lift">
                <ScoreBreakdown metrics={analysisResults?.metrics || []} />
              </Card>

              {/* Quick Stats */}
              <Card className="professional-card p-10 hover-lift">
                <h3 className="text-2xl font-bold mb-8 text-foreground">Quick Insights</h3>
                <div className="space-y-4">
                  <div className="strength-indicator flex items-center justify-between p-5 rounded-xl border transition-all duration-300 hover:scale-105">
                    <span className="text-base font-semibold text-foreground">Strengths Found</span>
                    <span className="text-2xl font-bold text-success">
                      {analysisResults?.recommendations?.filter((r: any) => r.type === "strength").length || 0}
                    </span>
                  </div>
                  <div className="priority-medium flex items-center justify-between p-5 rounded-xl border transition-all duration-300 hover:scale-105">
                    <span className="text-base font-semibold text-foreground">Areas to Improve</span>
                    <span className="text-2xl font-bold text-warning">
                      {analysisResults?.recommendations?.filter((r: any) => r.type === "improvement").length || 0}
                    </span>
                  </div>
                  <div className="priority-high flex items-center justify-between p-5 rounded-xl border transition-all duration-300 hover:scale-105">
                    <span className="text-base font-semibold text-foreground">High Priority</span>
                    <span className="text-2xl font-bold text-destructive">
                      {analysisResults?.recommendations?.filter((r: any) => r.priority === "high").length || 0}
                    </span>
                  </div>
                </div>
              </Card>
            </div>

            {/* AI-Powered Analysis Tabs */}
            <Card className="professional-card p-8 hover-lift">
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 shadow-card">
                  <Brain className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-4xl font-bold text-gradient mb-4">
                  AI-Powered Analysis
                </h3>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Comprehensive insights and actionable recommendations powered by advanced AI
                </p>
              </div>

              <Tabs defaultValue="core-analysis" className="space-y-8">
                {/* Core Analysis Section */}
                <div className="space-y-6">
                  <div className="text-center">
                    <h4 className="text-2xl font-bold text-gradient mb-2">Core Analysis Overview</h4>
                    <p className="text-muted-foreground">Essential insights and fundamental analysis of your resume</p>
                  </div>
                  <TabsList className="grid w-full grid-cols-3 h-20 bg-muted/30 rounded-2xl p-3 border border-border/50 gap-2">
                    <TabsTrigger 
                      value="core-analysis" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Brain className="w-5 h-5" />
                      <span>Core Analysis</span>
                      <span className="text-xs opacity-75">Comprehensive Overview</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="recommendations" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Target className="w-5 h-5" />
                      <span>Key Recommendations</span>
                      <span className="text-xs opacity-75">Priority Improvements</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="progress" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Progress Tracking</span>
                      <span className="text-xs opacity-75">Current Status</span>
                    </TabsTrigger>
                  </TabsList>
                  
                  {/* AI Tools & Features Section */}
                  <div className="text-center mt-12">
                    <h4 className="text-2xl font-bold text-gradient mb-2">AI Tools & Advanced Features</h4>
                    <p className="text-muted-foreground">Specialized AI-powered tools for detailed optimization</p>
                  </div>
                  <TabsList className="grid w-full grid-cols-4 h-20 bg-muted/30 rounded-2xl p-3 border border-border/50 gap-2">
                    <TabsTrigger 
                      value="keywords" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Brain className="w-5 h-5" />
                      <span>Keyword Optimizer</span>
                      <span className="text-xs opacity-75">ATS Keywords</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="rewriter" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>AI Resume Rewriter</span>
                      <span className="text-xs opacity-75">Content Enhancement</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="jobMatch" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Target className="w-5 h-5" />
                      <span>Job Match Analysis</span>
                      <span className="text-xs opacity-75">Compatibility Score</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="skillsGap" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <ArrowRight className="w-5 h-5" />
                      <span>Skills Gap Analysis</span>
                      <span className="text-xs opacity-75">Missing Skills</span>
                    </TabsTrigger>
                  </TabsList>
                  
                  {/* Specialized Insights Section */}
                  <div className="text-center mt-12">
                    <h4 className="text-2xl font-bold text-gradient mb-2">Specialized Insights</h4>
                    <p className="text-muted-foreground">Industry-specific analysis and advanced features</p>
                  </div>
                  <TabsList className="grid w-full grid-cols-4 h-20 bg-muted/30 rounded-2xl p-3 border border-border/50 gap-2">
                    <TabsTrigger 
                      value="keywordGap" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Brain className="w-5 h-5" />
                      <span>Keyword Gap</span>
                      <span className="text-xs opacity-75">Missing Keywords</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="insights" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Industry Insights</span>
                      <span className="text-xs opacity-75">Market Trends</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="careerInsights" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Target className="w-5 h-5" />
                      <span>Career Insights</span>
                      <span className="text-xs opacity-75">Growth Path</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="benchmarking" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <ArrowRight className="w-5 h-5" />
                      <span>Benchmarking</span>
                      <span className="text-xs opacity-75">Peer Comparison</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* Additional Tools Section */}
                  <div className="text-center mt-12">
                    <h4 className="text-2xl font-bold text-gradient mb-2">Additional Tools</h4>
                    <p className="text-muted-foreground">Extra utilities and formatting tools</p>
                  </div>
                  <TabsList className="grid w-full grid-cols-3 h-20 bg-muted/30 rounded-2xl p-3 border border-border/50 gap-2">
                    <TabsTrigger 
                      value="suggestions" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Brain className="w-5 h-5" />
                      <span>AI Text Suggestions</span>
                      <span className="text-xs opacity-75">Content Ideas</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="formatting" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Formatting Scanner</span>
                      <span className="text-xs opacity-75">Layout Analysis</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="export" 
                      className="rounded-xl text-sm font-semibold transition-all duration-300 flex flex-col gap-2 h-full"
                    >
                      <Target className="w-5 h-5" />
                      <span>Export & Download</span>
                      <span className="text-xs opacity-75">Save Results</span>
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="core-analysis" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Overall Score Section */}
                      <div className="space-y-6">
                        <div className="text-center">
                          <h4 className="text-xl font-bold text-foreground mb-4">Overall ATS Score</h4>
                          <CircularProgress score={analysisResults?.overallScore || 0} size={150} />
                          <p className="text-sm text-muted-foreground mt-4">
                            Your resume's compatibility with Applicant Tracking Systems
                          </p>
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-card/50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-primary">
                              {analysisResults?.keywordSuggestions?.length || 0}
                            </div>
                            <div className="text-sm text-muted-foreground">Keywords Found</div>
                          </div>
                          <div className="bg-card/50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-primary">
                              {analysisResults?.recommendations?.length || 0}
                            </div>
                            <div className="text-sm text-muted-foreground">Recommendations</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Score Breakdown */}
                      <div className="space-y-6">
                        <h4 className="text-xl font-bold text-foreground">Detailed Score Breakdown</h4>
                        <ScoreBreakdown 
                          metrics={[
                            { label: "Keywords", score: analysisResults?.scores?.keywords || 0, maxScore: 100 },
                            { label: "Formatting", score: analysisResults?.scores?.formatting || 0, maxScore: 100 },
                            { label: "Content", score: analysisResults?.scores?.content || 0, maxScore: 100 },
                            { label: "Skills", score: analysisResults?.scores?.skills || 0, maxScore: 100 },
                            { label: "Experience", score: analysisResults?.scores?.experience || 0, maxScore: 100 },
                          ]}
                        />
                      </div>
                    </div>
                    
                    {/* Key Insights Summary */}
                    <div className="mt-8 pt-8 border-t border-border/50">
                      <h4 className="text-xl font-bold text-foreground mb-6">Key Insights at a Glance</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-card/50 rounded-xl p-6 text-center">
                          <Brain className="w-8 h-8 text-primary mx-auto mb-3" />
                          <h5 className="font-semibold text-foreground mb-2">AI Analysis</h5>
                          <p className="text-sm text-muted-foreground">
                            Advanced AI has analyzed your resume for optimization opportunities
                          </p>
                        </div>
                        <div className="bg-card/50 rounded-xl p-6 text-center">
                          <Target className="w-8 h-8 text-primary mx-auto mb-3" />
                          <h5 className="font-semibold text-foreground mb-2">ATS Optimized</h5>
                          <p className="text-sm text-muted-foreground">
                            Recommendations focused on passing applicant tracking systems
                          </p>
                        </div>
                        <div className="bg-card/50 rounded-xl p-6 text-center">
                          <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
                          <h5 className="font-semibold text-foreground mb-2">Content Enhancement</h5>
                          <p className="text-sm text-muted-foreground">
                            Improve impact with better language and formatting
                          </p>
                        </div>
                        <div className="bg-card/50 rounded-xl p-6 text-center">
                          <ArrowRight className="w-8 h-8 text-primary mx-auto mb-3" />
                          <h5 className="font-semibold text-foreground mb-2">Career Growth</h5>
                          <p className="text-sm text-muted-foreground">
                            Insights for advancing your career trajectory
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="recommendations" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <RecommendationCard
                      recommendations={analysisResults?.recommendations || []}
                      onDownloadRevised={() => {
                        toast({
                          title: "Feature coming soon!",
                          description: "Revised resume download will be available in the next update",
                        });
                      }}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="keywords" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <KeywordOptimizer
                      suggestions={analysisResults?.keywordSuggestions || []}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="keywordGap" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                  <KeywordGapAnalyzer
                    preAnalyzedKeywords={analysisResults?.keywordGapAnalysis}
                  />
                  </div>
                </TabsContent>
                
                <TabsContent value="skillsGap" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                  <SkillGapAnalysis
                    skills={analysisResults?.skillGapAnalysis || []}
                  />
                  </div>
                </TabsContent>
                
                <TabsContent value="suggestions" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                  <AITextSuggestions
                    suggestions={analysisResults?.textSuggestions || []}
                  />
                  </div>
                </TabsContent>
                
                <TabsContent value="insights" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <IndustryInsights 
                      industry={analysisResults?.industryInsights?.industry || "Technology"}
                      metrics={analysisResults?.industryInsights?.metrics || []}
                      trends={analysisResults?.industryInsights?.trends || []}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="progress" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <ProgressTracker
                      currentScore={analysisResults?.overallScore || 0}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="export" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <PDFExport
                      analysisResults={analysisResults}
                      resumeFileName={resumeFile?.name}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="rewriter" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <AIResumeRewriter />
                  </div>
                </TabsContent>
                
                <TabsContent value="jobMatch" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <JobMatchPercentage overallScore={analysisResults?.overallScore} />
                  </div>
                </TabsContent>
                
                <TabsContent value="formatting" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <FormattingScanner readabilityScore={analysisResults?.overallScore} />
                  </div>
                </TabsContent>
                
                <TabsContent value="careerInsights" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <CareerInsightsPanel />
                  </div>
                </TabsContent>
                
                <TabsContent value="benchmarking" className="space-y-6 mt-8">
                  <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
                    <BenchmarkingComponent />
                  </div>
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