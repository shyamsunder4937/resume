import { BarChart3, TrendingUp, Users, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface IndustryMetric {
  label: string;
  value: number;
  benchmark: number;
  trend: "up" | "down" | "stable";
}

interface IndustryTrend {
  skill: string;
  growth: number;
  demand: "rising" | "stable" | "declining";
}

interface IndustryInsightsProps {
  industry: string;
  metrics: IndustryMetric[];
  trends: IndustryTrend[];
  className?: string;
}

export const IndustryInsights = ({ industry, metrics, trends, className }: IndustryInsightsProps) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-3 h-3 text-success" />;
      case "down": return <TrendingUp className="w-3 h-3 text-destructive rotate-180" />;
      default: return <TrendingUp className="w-3 h-3 text-muted-foreground" />;
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "rising": return "bg-success/10 text-success border-success/20";
      case "declining": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getPerformanceColor = (value: number, benchmark: number) => {
    const ratio = value / benchmark;
    if (ratio >= 1.1) return "text-success";
    if (ratio >= 0.9) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <BarChart3 className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Industry Insights</h3>
          <p className="text-sm text-muted-foreground">
            {industry} market trends and benchmarks
          </p>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground flex items-center space-x-2">
          <Award className="w-4 h-4" />
          <span>Your Performance vs Industry</span>
        </h4>
        
        <div className="grid gap-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="p-4 bg-card border rounded-lg animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">{metric.label}</span>
                  {getTrendIcon(metric.trend)}
                </div>
                <div className="text-right">
                  <span className={cn("font-bold", getPerformanceColor(metric.value, metric.benchmark))}>
                    {metric.value}%
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">
                    vs {metric.benchmark}% avg
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Progress value={metric.value} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Below Average</span>
                  <span>Industry Average: {metric.benchmark}%</span>
                  <span>Excellent</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Skills */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground flex items-center space-x-2">
          <Users className="w-4 h-4" />
          <span>Trending Skills in {industry}</span>
        </h4>
        
        <div className="grid gap-3">
          {trends.map((trend, index) => (
            <div
              key={trend.skill}
              className="flex items-center justify-between p-3 bg-card border rounded-lg animate-fade-in-up"
              style={{ animationDelay: `${(index + metrics.length) * 100}ms` }}
            >
              <div className="flex items-center space-x-3">
                <span className="font-medium text-sm">{trend.skill}</span>
                <Badge className={cn("text-xs", getDemandColor(trend.demand))}>
                  {trend.demand}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">
                  +{trend.growth}% demand
                </span>
                <TrendingUp className="w-3 h-3 text-success" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Industry Summary */}
      <div className="p-4 bg-gradient-card border rounded-lg">
        <h4 className="font-medium text-foreground mb-2">AI Market Summary</h4>
        <p className="text-sm text-muted-foreground">
          The {industry} sector is experiencing rapid growth in AI and automation roles. 
          Focus on technical skills, especially cloud platforms and machine learning frameworks. 
          Soft skills like adaptability and continuous learning are increasingly valued.
        </p>
      </div>
    </div>
  );
};