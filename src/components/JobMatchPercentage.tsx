import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Briefcase, CheckCircle, Info, Lightbulb, TrendingUp } from "lucide-react";

interface JobSuggestion {
  title: string;
  matchPercentage: number;
  description: string;
  requiredSkills: string[];
  salary?: string;
  growthTrend?: "up" | "stable" | "down";
}

interface JobMatchPercentageProps {
  overallScore?: number;
  jobTitle?: string;
  matchPercentage?: number;
  keySkillsMatch?: { skill: string; matched: boolean }[];
  jobSuggestions?: JobSuggestion[];
  className?: string;
}

export const JobMatchPercentage = ({
  overallScore = 75,
  jobTitle = "Senior Frontend Developer",
  matchPercentage = 68,
  keySkillsMatch,
  jobSuggestions,
  className,
}: JobMatchPercentageProps) => {
  const [activeTab, setActiveTab] = useState("match");
  
  // Mock data for demonstration
  const mockKeySkillsMatch = keySkillsMatch || [
    { skill: "React.js", matched: true },
    { skill: "TypeScript", matched: true },
    { skill: "Redux", matched: false },
    { skill: "GraphQL", matched: false },
    { skill: "Jest", matched: true },
    { skill: "Webpack", matched: true },
    { skill: "CSS-in-JS", matched: true },
    { skill: "Performance Optimization", matched: false },
    { skill: "Responsive Design", matched: true },
    { skill: "CI/CD", matched: false },
  ];
  
  const mockJobSuggestions = jobSuggestions || [
    {
      title: "Frontend Developer",
      matchPercentage: 85,
      description: "Focus on implementing user interfaces with modern JavaScript frameworks",
      requiredSkills: ["JavaScript", "HTML", "CSS", "React", "Responsive Design"],
      salary: "$80,000 - $110,000",
      growthTrend: "up",
    },
    {
      title: "UI Developer",
      matchPercentage: 82,
      description: "Create visually appealing and user-friendly interfaces with a focus on UX",
      requiredSkills: ["HTML", "CSS", "JavaScript", "UI/UX", "Design Systems"],
      salary: "$75,000 - $105,000",
      growthTrend: "up",
    },
    {
      title: "React Developer",
      matchPercentage: 80,
      description: "Specialize in building applications using React.js and its ecosystem",
      requiredSkills: ["React", "Redux", "JavaScript", "CSS", "API Integration"],
      salary: "$85,000 - $120,000",
      growthTrend: "up",
    },
    {
      title: "JavaScript Engineer",
      matchPercentage: 78,
      description: "Focus on JavaScript-heavy applications and frameworks",
      requiredSkills: ["JavaScript", "ES6+", "Web APIs", "Frontend Frameworks"],
      salary: "$80,000 - $115,000",
      growthTrend: "stable",
    },
    {
      title: "Full Stack Developer",
      matchPercentage: 72,
      description: "Work on both frontend and backend aspects of web applications",
      requiredSkills: ["JavaScript", "React", "Node.js", "Databases", "API Design"],
      salary: "$90,000 - $130,000",
      growthTrend: "up",
    },
  ];
  
  const matchedSkills = mockKeySkillsMatch.filter(skill => skill.matched);
  const matchedSkillsPercentage = Math.round((matchedSkills.length / mockKeySkillsMatch.length) * 100);
  
  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return "text-success bg-success/10";
    if (percentage >= 60) return "text-warning bg-warning/10";
    return "text-destructive bg-destructive/10";
  };
  
  const getMatchText = (percentage: number) => {
    if (percentage >= 80) return "Excellent Match";
    if (percentage >= 60) return "Good Match";
    if (percentage >= 40) return "Fair Match";
    return "Poor Match";
  };
  
  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-success";
    if (percentage >= 60) return "bg-warning";
    return "bg-destructive";
  };
  
  const getTrendIcon = (trend?: "up" | "stable" | "down") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-success" />;
      case "stable":
        return <ArrowRight className="w-4 h-4 text-warning" />;
      case "down":
        return <TrendingUp className="w-4 h-4 text-destructive rotate-180" />;
      default:
        return null;
    }
  };
  
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Job Match Analysis</h3>
          <p className="text-sm text-muted-foreground">
            See how well your resume matches the job requirements and explore alternative roles
          </p>
        </div>
      </div>
      
      <Tabs defaultValue="match" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="match" className="text-base">
            <Briefcase className="w-4 h-4 mr-2" />
            Job Match
          </TabsTrigger>
          <TabsTrigger value="suggestions" className="text-base">
            <Lightbulb className="w-4 h-4 mr-2" />
            Alternative Roles
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="match" className="space-y-6">
          {/* Current Job Match Card */}
          <Card className="p-6 border border-border/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h4 className="text-lg font-semibold mb-1">{jobTitle}</h4>
                <div className="flex items-center">
                  <Badge className={`${getMatchColor(matchPercentage)} border-none font-medium`}>
                    {getMatchText(matchPercentage)}
                  </Badge>
                  <span className="text-sm text-muted-foreground ml-2">
                    Based on your resume and the job description
                  </span>
                </div>
              </div>
              
              <div className="mt-4 md:mt-0 text-center md:text-right">
                <div className="text-3xl font-bold">{matchPercentage}%</div>
                <div className="text-sm text-muted-foreground">Match Percentage</div>
              </div>
            </div>
            
            <div className="space-y-1 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span>Match Strength</span>
                <span className="font-medium">{matchPercentage}%</span>
              </div>
              <Progress 
                value={matchPercentage} 
                max={100} 
                className="h-2"
                indicatorClassName={getProgressColor(matchPercentage)}
              />
            </div>
            
            <div className="space-y-1 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span>Key Skills Match</span>
                <span className="font-medium">{matchedSkillsPercentage}%</span>
              </div>
              <Progress 
                value={matchedSkillsPercentage} 
                max={100} 
                className="h-2"
                indicatorClassName={getProgressColor(matchedSkillsPercentage)}
              />
            </div>
            
            <div className="space-y-1 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span>ATS Score</span>
                <span className="font-medium">{overallScore}%</span>
              </div>
              <Progress 
                value={overallScore} 
                max={100} 
                className="h-2"
                indicatorClassName={getProgressColor(overallScore)}
              />
            </div>
            
            <div className="mt-8">
              <h5 className="text-base font-semibold mb-3">Key Skills Analysis</h5>
              <div className="flex flex-wrap gap-2">
                {mockKeySkillsMatch.map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant={skill.matched ? "default" : "outline"}
                    className={skill.matched ? "bg-primary/80" : "text-muted-foreground"}
                  >
                    {skill.matched && <CheckCircle className="w-3 h-3 mr-1" />}
                    {skill.skill}
                  </Badge>
                ))}
              </div>
            </div>
            
            {matchPercentage < 70 && (
              <div className="mt-6 p-4 rounded-lg bg-amber-50 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/50">
                <div className="flex">
                  <Info className="w-5 h-5 text-amber-500 dark:text-amber-400 mr-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                      Your match percentage is below 70%
                    </p>
                    <p className="text-sm text-amber-700 dark:text-amber-400/80 mt-1">
                      Consider exploring alternative roles that better match your skills or updating your resume to include more relevant keywords.
                    </p>
                    <Button 
                      variant="link" 
                      className="h-auto p-0 text-amber-700 dark:text-amber-400 font-medium text-sm mt-2"
                      onClick={() => setActiveTab("suggestions")}
                    >
                      View suggested alternative roles
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
          
          {/* Improvement Tips */}
          <Card className="p-6 border border-border/50">
            <h4 className="text-lg font-semibold mb-4">How to Improve Your Match</h4>
            
            <ul className="space-y-3">
              <li className="flex">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-xs font-bold text-primary">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Add missing key skills to your resume</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Focus on adding {mockKeySkillsMatch.filter(s => !s.matched).map(s => s.skill).join(", ")}.
                  </p>
                </div>
              </li>
              
              <li className="flex">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-xs font-bold text-primary">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Use more industry-specific terminology</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Incorporate terms and phrases commonly used in {jobTitle} job descriptions.
                  </p>
                </div>
              </li>
              
              <li className="flex">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-xs font-bold text-primary">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Quantify your achievements</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Add metrics and numbers to demonstrate the impact of your work.
                  </p>
                </div>
              </li>
              
              <li className="flex">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-xs font-bold text-primary">4</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Tailor your experience to the job requirements</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Highlight relevant projects and responsibilities that align with this role.
                  </p>
                </div>
              </li>
            </ul>
          </Card>
        </TabsContent>
        
        <TabsContent value="suggestions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockJobSuggestions.map((job, index) => (
              <Card key={index} className="p-5 border border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-base font-semibold">{job.title}</h4>
                  <Badge className={`${getMatchColor(job.matchPercentage)} border-none`}>
                    {job.matchPercentage}% Match
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">{job.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium mb-1">Required Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.requiredSkills.map((skill, i) => (
                        <Badge 
                          key={i} 
                          variant="outline"
                          className="text-xs py-0 px-1.5 h-5 font-normal"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between pt-2">
                    {job.salary && (
                      <div>
                        <p className="text-xs font-medium mb-0.5">Salary Range</p>
                        <p className="text-sm">{job.salary}</p>
                      </div>
                    )}
                    
                    {job.growthTrend && (
                      <div className="text-right">
                        <p className="text-xs font-medium mb-0.5">Growth Trend</p>
                        <div className="flex items-center justify-end">
                          {getTrendIcon(job.growthTrend)}
                          <span className="text-sm ml-1">
                            {job.growthTrend === "up" ? "Growing" : job.growthTrend === "stable" ? "Stable" : "Declining"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <Card className="p-5 border border-border/50 bg-muted/30">
            <div className="flex">
              <Info className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <div>
                <h5 className="text-sm font-medium mb-1">About These Suggestions</h5>
                <p className="text-sm text-muted-foreground">
                  These alternative roles are suggested based on your current skills and experience. 
                  The match percentage indicates how well your resume aligns with typical requirements for each role.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};