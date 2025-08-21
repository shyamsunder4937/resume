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
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-warning/10 rounded-lg">
          <TrendingUp className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Skills Gap Analysis</h3>
          <p className="text-sm text-muted-foreground">
            Compare your skills with job requirements
          </p>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-card border rounded-lg text-center">
          <div className="text-2xl font-bold text-success">{matchPercentage}%</div>
          <div className="text-xs text-muted-foreground">Skills Match</div>
        </div>
        <div className="p-4 bg-card border rounded-lg text-center">
          <div className="text-2xl font-bold text-destructive">{missingCritical}</div>
          <div className="text-xs text-muted-foreground">Critical Gaps</div>
        </div>
        <div className="p-4 bg-card border rounded-lg text-center">
          <div className="text-2xl font-bold text-foreground">{totalSkills}</div>
          <div className="text-xs text-muted-foreground">Total Skills</div>
        </div>
      </div>

      {/* Skills Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Detailed Breakdown</h4>
        
        <div className="space-y-3">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="p-4 bg-card border rounded-lg animate-fade-in-up"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {getSkillIcon(skill.hasSkill, skill.importance)}
                  <div>
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge 
                        className={cn("text-xs", getImportanceColor(skill.importance))}
                      >
                        {skill.importance.replace("-", " ")}
                      </Badge>
                      {!skill.hasSkill && (
                        <Badge variant="outline" className="text-xs text-destructive border-destructive/20">
                          Missing
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Market Demand</span>
                  <span className="font-medium">{skill.marketDemand}%</span>
                </div>
                <Progress 
                  value={skill.marketDemand} 
                  className="h-2"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};