import { CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScoreMetric {
  label: string;
  score: number;
  maxScore: number;
}

interface ScoreBreakdownProps {
  metrics: ScoreMetric[];
  className?: string;
}

export const ScoreBreakdown = ({ metrics, className }: ScoreBreakdownProps) => {
  const getMetricIcon = (percentage: number) => {
    if (percentage >= 80) return <CheckCircle className="w-5 h-5 text-success" />;
    if (percentage >= 60) return <TrendingUp className="w-5 h-5 text-warning" />;
    return <AlertTriangle className="w-5 h-5 text-destructive" />;
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-success";
    if (percentage >= 60) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Score Breakdown</h3>
      
      {metrics.map((metric, index) => {
        const percentage = (metric.score / metric.maxScore) * 100;
        
        return (
          <div 
            key={metric.label} 
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                {getMetricIcon(percentage)}
                <span className="text-sm font-medium text-foreground">
                  {metric.label}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                {metric.score}/{metric.maxScore}
              </span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={cn(
                  "h-2 rounded-full transition-all duration-1000 ease-out",
                  getProgressColor(percentage)
                )}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};