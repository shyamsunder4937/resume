import { CheckCircle, AlertTriangle, Lightbulb, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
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

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      case "low": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Recommendations
        </h3>
        {onDownloadRevised && (
          <Button
            onClick={onDownloadRevised}
            variant="outline"
            size="sm"
            className="shadow-soft"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Revised
          </Button>
        )}
      </div>

      {/* Strengths */}
      {strengths.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-success" />
            <h4 className="font-medium text-success">What's Working Well</h4>
          </div>
          
          <div className="space-y-3">
            {strengths.map((strength, index) => (
              <div 
                key={index}
                className="bg-success-light/50 border border-success/20 rounded-lg p-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h5 className="font-medium text-success-foreground mb-1">
                  {strength.title}
                </h5>
                <p className="text-sm text-success-foreground/80">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Improvements */}
      {improvements.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-warning" />
            <h4 className="font-medium text-warning">Areas to Improve</h4>
          </div>
          
          <div className="space-y-3">
            {improvements.map((improvement, index) => (
              <div 
                key={index}
                className="bg-warning-light/50 border border-warning/20 rounded-lg p-4 animate-fade-in-up"
                style={{ animationDelay: `${(strengths.length + index) * 100}ms` }}
              >
                <div className="flex items-start space-x-2">
                  <AlertTriangle className={cn("w-4 h-4 mt-0.5", getPriorityColor(improvement.priority))} />
                  <div className="flex-1">
                    <h5 className="font-medium text-warning-foreground mb-1">
                      {improvement.title}
                    </h5>
                    <p className="text-sm text-warning-foreground/80">
                      {improvement.description}
                    </p>
                    {improvement.priority && (
                      <span className={cn("text-xs font-medium mt-1 inline-block", getPriorityColor(improvement.priority))}>
                        {improvement.priority.charAt(0).toUpperCase() + improvement.priority.slice(1)} Priority
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};