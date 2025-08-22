import { CheckCircle, AlertTriangle, Lightbulb, Download, TrendingUp, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Recommendation {
  type: "improvement" | "strength";
  title: string;
  description: string;
  priority?: "high" | "medium" | "low";
}

interface RecommendationCardProps {
  recommendations: Recommendation[];
  onDownloadRevised?: () => void;
  className?: string;
}

export const RecommendationCard = ({ 
  recommendations, 
  onDownloadRevised,
  className 
}: RecommendationCardProps) => {
  const strengths = recommendations.filter(r => r.type === "strength");
  const improvements = recommendations.filter(r => r.type === "improvement");
  const highPriority = improvements.filter(r => r.priority === "high");
  const mediumPriority = improvements.filter(r => r.priority === "medium");
  const lowPriority = improvements.filter(r => r.priority === "low");

  const getPriorityStyles = (priority?: string) => {
    switch (priority) {
      case "high": return {
        badge: "priority-high",
        card: "bg-destructive/5 border-destructive/20 hover:bg-destructive/10",
        icon: "text-destructive"
      };
      case "medium": return {
        badge: "priority-medium", 
        card: "bg-warning/5 border-warning/20 hover:bg-warning/10",
        icon: "text-warning"
      };
      case "low": return {
        badge: "priority-low",
        card: "bg-muted/30 border-border hover:bg-muted/50", 
        icon: "text-muted-foreground"
      };
      default: return {
        badge: "priority-low",
        card: "bg-muted/30 border-border hover:bg-muted/50",
        icon: "text-muted-foreground"
      };
    }
  };

  const getPriorityIcon = (priority?: string) => {
    switch (priority) {
      case "high": return <Zap className="w-4 h-4" />;
      case "medium": return <Target className="w-4 h-4" />;
      case "low": return <TrendingUp className="w-4 h-4" />;
      default: return <TrendingUp className="w-4 h-4" />;
    }
  };

  return (
    <div className={cn("space-y-8", className)}>
      {/* Header with Stats */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-foreground">
              Professional Recommendations
            </h3>
            <p className="text-muted-foreground">
              AI-powered insights to optimize your resume
            </p>
          </div>
          {onDownloadRevised && (
            <Button
              onClick={onDownloadRevised}
              className="professional-button hover-scale"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Revised
            </Button>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="professional-card p-4 text-center">
            <div className="text-2xl font-bold text-success">{strengths.length}</div>
            <div className="text-sm text-muted-foreground">Strengths</div>
          </div>
          <div className="professional-card p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{highPriority.length}</div>
            <div className="text-sm text-muted-foreground">High Priority</div>
          </div>
          <div className="professional-card p-4 text-center">
            <div className="text-2xl font-bold text-warning">{mediumPriority.length}</div>
            <div className="text-sm text-muted-foreground">Medium Priority</div>
          </div>
          <div className="professional-card p-4 text-center">
            <div className="text-2xl font-bold text-muted-foreground">{lowPriority.length}</div>
            <div className="text-sm text-muted-foreground">Low Priority</div>
          </div>
        </div>
      </div>

      {/* Strengths Section */}
      {strengths.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div>
              <h4 className="text-xl font-semibold text-success">Resume Strengths</h4>
              <p className="text-sm text-muted-foreground">Areas where your resume excels</p>
            </div>
          </div>
          
          <div className="grid gap-4">
            {strengths.map((strength, index) => (
              <div 
                key={index}
                className="strength-indicator border rounded-xl p-6 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-success/20 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-success" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-lg font-semibold text-foreground mb-2">
                      {strength.title}
                    </h5>
                    <p className="text-muted-foreground leading-relaxed">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Improvements Section */}
      {improvements.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="text-xl font-semibold text-primary">Optimization Opportunities</h4>
              <p className="text-sm text-muted-foreground">Prioritized improvements for better ATS performance</p>
            </div>
          </div>

          {/* High Priority Improvements */}
          {highPriority.length > 0 && (
            <div className="space-y-3">
              <h5 className="text-lg font-semibold text-destructive flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>Critical Improvements</span>
              </h5>
              <div className="grid gap-4">
                {highPriority.map((improvement, index) => (
                  <div 
                    key={index}
                    className={cn("border rounded-xl p-6 hover-lift animate-fade-in transition-all duration-300", getPriorityStyles(improvement.priority).card)}
                    style={{ animationDelay: `${(strengths.length + index) * 100}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={cn("p-2 rounded-lg", getPriorityStyles(improvement.priority).icon, "bg-destructive/20")}>
                        {getPriorityIcon(improvement.priority)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h6 className="text-lg font-semibold text-foreground">
                            {improvement.title}
                          </h6>
                          <Badge className={getPriorityStyles(improvement.priority).badge}>
                            High Priority
                          </Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {improvement.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Medium Priority Improvements */}
          {mediumPriority.length > 0 && (
            <div className="space-y-3">
              <h5 className="text-lg font-semibold text-warning flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Important Improvements</span>
              </h5>
              <div className="grid gap-4">
                {mediumPriority.map((improvement, index) => (
                  <div 
                    key={index}
                    className={cn("border rounded-xl p-6 hover-lift animate-fade-in transition-all duration-300", getPriorityStyles(improvement.priority).card)}
                    style={{ animationDelay: `${(strengths.length + highPriority.length + index) * 100}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={cn("p-2 rounded-lg", getPriorityStyles(improvement.priority).icon, "bg-warning/20")}>
                        {getPriorityIcon(improvement.priority)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h6 className="text-lg font-semibold text-foreground">
                            {improvement.title}
                          </h6>
                          <Badge className={getPriorityStyles(improvement.priority).badge}>
                            Medium Priority
                          </Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {improvement.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Low Priority Improvements */}
          {lowPriority.length > 0 && (
            <div className="space-y-3">
              <h5 className="text-lg font-semibold text-muted-foreground flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Enhancement Suggestions</span>
              </h5>
              <div className="grid gap-4">
                {lowPriority.map((improvement, index) => (
                  <div 
                    key={index}
                    className={cn("border rounded-xl p-6 hover-lift animate-fade-in transition-all duration-300", getPriorityStyles(improvement.priority).card)}
                    style={{ animationDelay: `${(strengths.length + highPriority.length + mediumPriority.length + index) * 100}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={cn("p-2 rounded-lg", getPriorityStyles(improvement.priority).icon, "bg-muted/20")}>
                        {getPriorityIcon(improvement.priority)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h6 className="text-lg font-semibold text-foreground">
                            {improvement.title}
                          </h6>
                          <Badge className={getPriorityStyles(improvement.priority).badge}>
                            Low Priority
                          </Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {improvement.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};