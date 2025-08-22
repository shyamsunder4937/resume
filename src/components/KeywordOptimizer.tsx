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
    <div className={cn("space-y-8", className)}>
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-primary rounded-2xl mb-4 shadow-card">
          <Search className="w-7 h-7 text-primary-foreground" />
        </div>
        <h3 className="text-2xl font-bold text-gradient mb-2">AI Keyword Optimization</h3>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Strategic keywords powered by AI to maximize your ATS compatibility
        </p>
      </div>

      {Object.entries(groupedSuggestions).map(([category, keywords]) => (
        <div key={category} className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gradient-card rounded-xl border border-border/50">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                {getCategoryIcon(category)}
              </div>
              <div>
                <h4 className="text-lg font-bold text-foreground capitalize">
                  {category} Skills
                </h4>
                <p className="text-sm text-muted-foreground">
                  {keywords.length} AI-recommended keywords
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="text-sm px-3 py-1 font-semibold bg-primary/10 text-primary border-primary/20">
              {keywords.length} suggested
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {keywords.map((suggestion, index) => (
              <div
                key={suggestion.keyword}
                className="group relative bg-gradient-card border border-border/50 rounded-xl p-5 hover:shadow-card transition-all duration-300 animate-fade-in-up hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h5 className="font-bold text-base text-foreground">
                        {suggestion.keyword}
                      </h5>
                      <p className="text-sm text-muted-foreground">
                        Found {suggestion.frequency}x in job posts
                      </p>
                    </div>
                    <Badge 
                      className={cn("text-xs font-semibold px-2 py-1", getPriorityColor(suggestion.priority))}
                    >
                      {suggestion.priority}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="w-full bg-muted/30 rounded-full h-2">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(suggestion.frequency, 100)}%` }}
                      ></div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="ml-3 h-8 px-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 border-primary/20 text-primary hover:bg-primary/10"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};