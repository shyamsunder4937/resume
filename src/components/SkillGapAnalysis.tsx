import { CheckCircle, AlertCircle, Clock, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Skill {
  name: string;
  hasSkill: boolean;
  importance: "critical" | "important" | "nice-to-have";
  marketDemand: number; // 0-100
}

interface SkillGapAnalysisProps {
  skills: Skill[];
  className?: string;
}

export const SkillGapAnalysis = ({ skills, className }: SkillGapAnalysisProps) => {
  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case "critical": return "bg-destructive/10 text-destructive border-destructive/20";
      case "important": return "bg-warning/10 text-warning border-warning/20";
      case "nice-to-have": return "bg-success/10 text-success border-success/20";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getSkillIcon = (hasSkill: boolean, importance: string) => {
    if (hasSkill) return <CheckCircle className="w-4 h-4 text-success" />;
    if (importance === "critical") return <AlertCircle className="w-4 h-4 text-destructive" />;
    return <Clock className="w-4 h-4 text-warning" />;
  };

  const missingCritical = skills.filter(s => !s.hasSkill && s.importance === "critical").length;
  const totalSkills = skills.length;
  const matchPercentage = Math.round((skills.filter(s => s.hasSkill).length / totalSkills) * 100);

  return (
    <div className={cn("space-y-8", className)}>
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-warning rounded-2xl mb-4 shadow-card">
          <TrendingUp className="w-7 h-7 text-warning-foreground" />
        </div>
        <h3 className="text-2xl font-bold text-gradient-warning mb-2">Skills Gap Analysis</h3>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          AI-powered comparison of your skills against market demands
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group bg-gradient-card border border-border/50 rounded-2xl p-6 text-center shadow-card hover:shadow-strong transition-all duration-300">
          <div className="w-12 h-12 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6 text-success" />
          </div>
          <div className="text-3xl font-bold text-success mb-2">{matchPercentage}%</div>
          <div className="text-sm text-muted-foreground font-medium">Skills Match Rate</div>
        </div>
        <div className="group bg-gradient-card border border-border/50 rounded-2xl p-6 text-center shadow-card hover:shadow-strong transition-all duration-300">
          <div className="w-12 h-12 bg-destructive/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-destructive" />
          </div>
          <div className="text-3xl font-bold text-destructive mb-2">{missingCritical}</div>
          <div className="text-sm text-muted-foreground font-medium">Critical Gaps</div>
        </div>
        <div className="group bg-gradient-card border border-border/50 rounded-2xl p-6 text-center shadow-card hover:shadow-strong transition-all duration-300">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <div className="text-3xl font-bold text-foreground mb-2">{totalSkills}</div>
          <div className="text-sm text-muted-foreground font-medium">Total Skills Analyzed</div>
        </div>
      </div>

      {/* Skills Breakdown */}
      <div className="space-y-6">
        <div className="text-center">
          <h4 className="text-xl font-bold text-foreground mb-2">Detailed Skills Analysis</h4>
          <p className="text-muted-foreground">Individual skill assessment with market demand insights</p>
        </div>
        
        <div className="grid gap-4">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-gradient-card border border-border/50 rounded-2xl p-6 shadow-card hover:shadow-strong transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    skill.hasSkill 
                      ? 'bg-success/10' 
                      : skill.importance === 'critical' 
                        ? 'bg-destructive/10' 
                        : 'bg-warning/10'
                  }`}>
                    {getSkillIcon(skill.hasSkill, skill.importance)}
                  </div>
                  <div>
                    <h5 className="text-lg font-bold text-foreground">{skill.name}</h5>
                    <div className="flex items-center space-x-3 mt-2">
                      <Badge 
                        className={cn("text-sm px-3 py-1 font-semibold", getImportanceColor(skill.importance))}
                      >
                        {skill.importance.replace("-", " ")}
                      </Badge>
                      {!skill.hasSkill && (
                        <Badge variant="outline" className="text-sm px-3 py-1 font-semibold text-destructive border-destructive/20 bg-destructive/5">
                          Missing Skill
                        </Badge>
                      )}
                      {skill.hasSkill && (
                        <Badge variant="outline" className="text-sm px-3 py-1 font-semibold text-success border-success/20 bg-success/5">
                          ✓ You Have This
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Market Demand</span>
                  <span className="text-lg font-bold text-foreground">{skill.marketDemand}%</span>
                </div>
                <div className="relative">
                  <Progress 
                    value={skill.marketDemand} 
                    className="h-3 bg-muted/30"
                  />
                  <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20"></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Low Demand</span>
                  <span>High Demand</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};