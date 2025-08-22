import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Award, BookOpen, ChevronRight, Lightbulb, Star, TrendingUp, Trophy, Zap } from "lucide-react";

interface SkillInsight {
  name: string;
  strength: number; // 0-100
  category: "technical" | "soft" | "domain" | "leadership";
  description?: string;
}

interface CareerPathStep {
  title: string;
  requiredSkills: string[];
  description: string;
  salaryRange?: string;
  timeToAchieve?: string;
}

interface CareerInsightsPanelProps {
  skillInsights?: SkillInsight[];
  careerPath?: CareerPathStep[];
  currentRole?: string;
  className?: string;
}

export const CareerInsightsPanel = ({
  skillInsights: initialSkillInsights,
  careerPath: initialCareerPath,
  currentRole = "Frontend Developer",
  className,
}: CareerInsightsPanelProps) => {
  const [activeTab, setActiveTab] = useState("strengths");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  // Mock data for demonstration
  const mockSkillInsights: SkillInsight[] = initialSkillInsights || [
    { name: "React.js", strength: 92, category: "technical", description: "Strong proficiency in React component architecture and hooks" },
    { name: "JavaScript", strength: 88, category: "technical", description: "Solid understanding of ES6+ features and async patterns" },
    { name: "CSS/SCSS", strength: 85, category: "technical", description: "Good knowledge of modern CSS techniques and responsive design" },
    { name: "TypeScript", strength: 78, category: "technical", description: "Good type definitions and interfaces, could improve on advanced types" },
    { name: "Testing", strength: 65, category: "technical", description: "Basic unit testing skills, needs improvement in integration testing" },
    { name: "State Management", strength: 82, category: "technical", description: "Strong Redux implementation, could explore context API more" },
    { name: "API Integration", strength: 80, category: "technical", description: "Good REST API integration, limited GraphQL experience" },
    { name: "Performance Optimization", strength: 68, category: "technical", description: "Basic optimization techniques, needs improvement in advanced scenarios" },
    { name: "Accessibility", strength: 60, category: "technical", description: "Basic understanding, needs more focus on ARIA and screen readers" },
    { name: "Communication", strength: 85, category: "soft", description: "Clear communication in documentation and team discussions" },
    { name: "Problem Solving", strength: 88, category: "soft", description: "Strong analytical skills and creative solution finding" },
    { name: "Teamwork", strength: 90, category: "soft", description: "Excellent collaboration and support for team members" },
    { name: "Time Management", strength: 75, category: "soft", description: "Good prioritization, could improve estimation accuracy" },
    { name: "Adaptability", strength: 82, category: "soft", description: "Quick to learn new technologies and adjust to changes" },
    { name: "E-commerce Domain", strength: 78, category: "domain", description: "Good understanding of online shopping flows and payment systems" },
    { name: "Project Management", strength: 72, category: "leadership", description: "Basic task management, needs improvement in resource planning" },
    { name: "Mentoring", strength: 68, category: "leadership", description: "Some experience guiding junior developers, could be more proactive" },
  ];
  
  const mockCareerPath: CareerPathStep[] = initialCareerPath || [
    {
      title: "Senior Frontend Developer",
      requiredSkills: ["Advanced React Patterns", "Performance Optimization", "Architecture Design", "Testing Strategy", "Technical Leadership"],
      description: "Lead complex frontend projects and mentor junior developers. Focus on architecture decisions and performance optimization.",
      salaryRange: "$100,000 - $140,000",
      timeToAchieve: "1-2 years",
    },
    {
      title: "Frontend Architect",
      requiredSkills: ["System Design", "Technical Documentation", "Cross-team Collaboration", "Frontend Infrastructure", "Build Optimization"],
      description: "Define technical standards, create scalable frontend architecture, and guide implementation across multiple teams.",
      salaryRange: "$130,000 - $180,000",
      timeToAchieve: "3-5 years",
    },
    {
      title: "Engineering Manager",
      requiredSkills: ["Team Leadership", "Project Planning", "Performance Reviews", "Hiring", "Budget Management"],
      description: "Lead a team of developers, manage project timelines and resources, and contribute to organizational strategy.",
      salaryRange: "$140,000 - $190,000",
      timeToAchieve: "4-6 years",
    },
    {
      title: "Director of Frontend Engineering",
      requiredSkills: ["Strategic Planning", "Cross-functional Leadership", "Department Management", "Technical Vision"],
      description: "Set the technical direction for frontend development across the organization and manage multiple teams.",
      salaryRange: "$160,000 - $220,000",
      timeToAchieve: "7-10 years",
    },
  ];
  
  const [skillInsights, setSkillInsights] = useState<SkillInsight[]>(mockSkillInsights);
  const [careerPath, setCareerPath] = useState<CareerPathStep[]>(mockCareerPath);
  
  const categories = ["all", ...Array.from(new Set(skillInsights.map(s => s.category)))];
  
  const filteredSkills = skillInsights.filter(skill => {
    if (selectedCategory === "all") return true;
    return skill.category === selectedCategory;
  });
  
  const strengths = filteredSkills.filter(skill => skill.strength >= 80);
  const improvements = filteredSkills.filter(skill => skill.strength < 80);
  
  const getStrengthColor = (strength: number) => {
    if (strength >= 90) return "text-success";
    if (strength >= 80) return "text-success/80";
    if (strength >= 70) return "text-warning";
    if (strength >= 60) return "text-warning/80";
    return "text-destructive/80";
  };
  
  const getProgressColor = (strength: number) => {
    if (strength >= 90) return "bg-success";
    if (strength >= 80) return "bg-success/80";
    if (strength >= 70) return "bg-warning";
    if (strength >= 60) return "bg-warning/80";
    return "bg-destructive/80";
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "technical":
        return <Zap className="w-4 h-4" />;
      case "soft":
        return <Lightbulb className="w-4 h-4" />;
      case "domain":
        return <BookOpen className="w-4 h-4" />;
      case "leadership":
        return <Trophy className="w-4 h-4" />;
      default:
        return <Star className="w-4 h-4" />;
    }
  };
  
  const getCategoryLabel = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };
  
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Career Insights</h3>
          <p className="text-sm text-muted-foreground">
            Understand your strengths, growth areas, and career progression path
          </p>
        </div>
      </div>
      
      <Tabs defaultValue="strengths" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="strengths" className="text-base">
            <Award className="w-4 h-4 mr-2" />
            Strengths & Growth
          </TabsTrigger>
          <TabsTrigger value="nextLevel" className="text-base">
            <TrendingUp className="w-4 h-4 mr-2" />
            Next Level Skills
          </TabsTrigger>
          <TabsTrigger value="careerPath" className="text-base">
            <ArrowRight className="w-4 h-4 mr-2" />
            Career Path
          </TabsTrigger>
        </TabsList>
        
        <div className="mb-6">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button 
                key={category} 
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="h-8 whitespace-nowrap"
              >
                {category !== "all" && getCategoryIcon(category)}
                <span className="ml-1">
                  {category === "all" ? "All Skills" : getCategoryLabel(category)}
                </span>
              </Button>
            ))}
          </div>
        </div>
        
        <TabsContent value="strengths" className="space-y-6">
          {/* Strengths Section */}
          <Card className="p-6 border border-border/50">
            <h4 className="text-lg font-semibold mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2 text-success" />
              Key Strengths
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {strengths.length > 0 ? (
                strengths.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg border border-border/30 bg-card/50">
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStrengthColor(skill.strength)} bg-muted/50`}>
                        {getCategoryIcon(skill.category)}
                      </div>
                    </div>
                    
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h5 className="font-medium text-sm truncate">{skill.name}</h5>
                        <Badge variant="outline" className={`${getStrengthColor(skill.strength)} border-none`}>
                          {skill.strength}%
                        </Badge>
                      </div>
                      
                      <div className="w-full h-1.5 bg-muted/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${getProgressColor(skill.strength)}`}
                          style={{ width: `${skill.strength}%` }}
                        />
                      </div>
                      
                      {skill.description && (
                        <p className="text-xs text-muted-foreground mt-1 truncate">{skill.description}</p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-6">
                  <p className="text-muted-foreground">No strengths found in the selected category.</p>
                </div>
              )}
            </div>
          </Card>
          
          {/* Growth Areas Section */}
          <Card className="p-6 border border-border/50">
            <h4 className="text-lg font-semibold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-warning" />
              Growth Areas
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {improvements.length > 0 ? (
                improvements.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg border border-border/30 bg-card/50">
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStrengthColor(skill.strength)} bg-muted/50`}>
                        {getCategoryIcon(skill.category)}
                      </div>
                    </div>
                    
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h5 className="font-medium text-sm truncate">{skill.name}</h5>
                        <Badge variant="outline" className={`${getStrengthColor(skill.strength)} border-none`}>
                          {skill.strength}%
                        </Badge>
                      </div>
                      
                      <div className="w-full h-1.5 bg-muted/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${getProgressColor(skill.strength)}`}
                          style={{ width: `${skill.strength}%` }}
                        />
                      </div>
                      
                      {skill.description && (
                        <p className="text-xs text-muted-foreground mt-1 truncate">{skill.description}</p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-6">
                  <p className="text-muted-foreground">No growth areas found in the selected category.</p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>
        
        <TabsContent value="nextLevel" className="space-y-6">
          <Card className="p-6 border border-border/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-lg font-semibold">Skills for Senior Frontend Developer</h4>
                <p className="text-sm text-muted-foreground">Focus on these skills to advance to the next level</p>
              </div>
              
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-none">
                Next Career Step
              </Badge>
            </div>
            
            <div className="space-y-4">
              {careerPath[0].requiredSkills.map((skill, index) => {
                const existingSkill = skillInsights.find(s => s.name.toLowerCase() === skill.toLowerCase());
                const skillStrength = existingSkill ? existingSkill.strength : 0;
                
                return (
                  <div key={index} className="border border-border/30 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium">{skill}</h5>
                      {existingSkill && (
                        <Badge variant="outline" className={`${getStrengthColor(skillStrength)} border-none`}>
                          {skillStrength}%
                        </Badge>
                      )}
                    </div>
                    
                    <Progress 
                      value={skillStrength} 
                      max={100} 
                      className="h-2 mb-3"
                      indicatorClassName={getProgressColor(skillStrength)}
                    />
                    
                    <div className="flex items-start space-x-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Lightbulb className="w-3 h-3 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {getSkillAdvice(skill, skillStrength)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </TabsContent>
        
        <TabsContent value="careerPath" className="space-y-6">
          <div className="relative">
            <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-primary/30 z-0"></div>
            
            <div className="space-y-6 relative z-10">
              {/* Current Role */}
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Star className="w-6 h-6 text-primary-foreground" />
                </div>
                
                <div className="ml-4 mt-1">
                  <Badge className="bg-primary text-primary-foreground border-none mb-2">
                    Current Role
                  </Badge>
                  <h4 className="text-lg font-semibold">{currentRole}</h4>
                </div>
              </div>
              
              {/* Career Path Steps */}
              {careerPath.map((step, index) => (
                <Card key={index} className="ml-6 border border-border/50">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="absolute -left-6 w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                          <span className="text-lg font-bold text-primary">{index + 1}</span>
                        </div>
                        <h4 className="text-lg font-semibold ml-6">{step.title}</h4>
                      </div>
                      
                      {step.timeToAchieve && (
                        <Badge variant="outline" className="bg-muted/50 border-none">
                          {step.timeToAchieve}
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    
                    <div className="mb-4">
                      <h5 className="text-sm font-medium mb-2">Required Skills</h5>
                      <div className="flex flex-wrap gap-2">
                        {step.requiredSkills.map((skill, i) => (
                          <Badge key={i} variant="secondary" className="bg-secondary/50">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    {step.salaryRange && (
                      <div className="text-sm">
                        <span className="font-medium">Typical Salary Range:</span>{" "}
                        <span className="text-muted-foreground">{step.salaryRange}</span>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Helper function to generate skill advice based on skill name and strength
function getSkillAdvice(skillName: string, strength: number): string {
  if (strength === 0) {
    // Skill not present
    switch (skillName.toLowerCase()) {
      case "advanced react patterns":
        return "Learn about render props, compound components, and higher-order components. Build a project using these patterns.";
      case "performance optimization":
        return "Study React profiler, memoization techniques, and bundle optimization. Optimize an existing application.";
      case "architecture design":
        return "Learn about frontend architecture patterns like Flux, MVC, and micro-frontends. Design a system architecture for a complex application.";
      case "testing strategy":
        return "Develop expertise in unit, integration, and E2E testing. Create a comprehensive test plan for a project.";
      case "technical leadership":
        return "Lead a feature implementation, conduct code reviews, and mentor junior developers.";
      default:
        return "Research this skill and create a learning plan. Look for courses, books, and projects to build expertise.";
    }
  } else if (strength < 50) {
    // Beginner level
    return "You have basic knowledge. Focus on practical applications and guided projects to strengthen this skill.";
  } else if (strength < 70) {
    // Intermediate level
    return "You have decent understanding. Work on more complex projects and deepen your knowledge through advanced resources.";
  } else if (strength < 85) {
    // Advanced level
    return "You're proficient but can still improve. Focus on edge cases, optimization, and teaching others to master this skill.";
  } else {
    // Expert level
    return "You have strong expertise. Consider creating content, mentoring others, or exploring cutting-edge applications of this skill.";
  }
}