import { Search, Plus, TrendingUp, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface KeywordSuggestion {
  keyword: string;
  frequency: number;
  priority: "high" | "medium" | "low";
  category: "technical" | "soft" | "industry";
}

interface KeywordOptimizerProps {
  suggestions: KeywordSuggestion[];
  className?: string;
}

export const KeywordOptimizer = ({ suggestions, className }: KeywordOptimizerProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive/10 text-destructive border-destructive/20";
      case "medium": return "bg-warning/10 text-warning border-warning/20";
      case "low": return "bg-muted text-muted-foreground border-border";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "technical": return <Target className="w-3 h-3" />;
      case "soft": return <TrendingUp className="w-3 h-3" />;
      case "industry": return <Search className="w-3 h-3" />;
      default: return <Plus className="w-3 h-3" />;
    }
  };

  const groupedSuggestions = suggestions.reduce((acc, suggestion) => {
    if (!acc[suggestion.category]) acc[suggestion.category] = [];
    acc[suggestion.category].push(suggestion);
    return acc;
  }, {} as Record<string, KeywordSuggestion[]>);

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Search className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Keyword Optimization</h3>
          <p className="text-sm text-muted-foreground">
            Strategic keywords to boost your ATS ranking
          </p>
        </div>
      </div>

      {Object.entries(groupedSuggestions).map(([category, keywords]) => (
        <div key={category} className="space-y-3">
          <div className="flex items-center space-x-2">
            {getCategoryIcon(category)}
            <h4 className="font-medium text-foreground capitalize">
              {category} Skills
            </h4>
            <Badge variant="secondary" className="text-xs">
              {keywords.length} suggested
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {keywords.map((suggestion, index) => (
              <div
                key={suggestion.keyword}
                className="group relative p-3 bg-card border rounded-lg hover:shadow-soft transition-all duration-200 animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="font-medium text-sm text-foreground">
                    {suggestion.keyword}
                  </span>
                  <Badge 
                    className={cn("text-xs", getPriorityColor(suggestion.priority))}
                  >
                    {suggestion.priority}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Found {suggestion.frequency}x in job posts
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-6 px-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};