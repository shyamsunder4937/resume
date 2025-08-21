import { Lightbulb, Copy, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TextSuggestion {
  section: string;
  original: string;
  improved: string;
  reason: string;
  impact: "high" | "medium" | "low";
}

interface AITextSuggestionsProps {
  suggestions: TextSuggestion[];
  className?: string;
}

export const AITextSuggestions = ({ suggestions, className }: AITextSuggestionsProps) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "bg-success/10 text-success border-success/20";
      case "medium": return "bg-warning/10 text-warning border-warning/20";
      case "low": return "bg-muted text-muted-foreground border-border";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const handleCopy = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-warning/10 rounded-lg">
          <Lightbulb className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Text Improvements</h3>
          <p className="text-sm text-muted-foreground">
            Enhanced content suggestions for better impact
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="p-6 bg-card border rounded-lg space-y-4 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium text-foreground">{suggestion.section}</h4>
                <p className="text-sm text-muted-foreground mt-1">{suggestion.reason}</p>
              </div>
              <Badge className={cn("text-xs", getImpactColor(suggestion.impact))}>
                {suggestion.impact} impact
              </Badge>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Original */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Original
                  </span>
                </div>
                <div className="p-3 bg-muted/50 border rounded-lg">
                  <p className="text-sm text-foreground/80">{suggestion.original}</p>
                </div>
              </div>

              {/* Improved */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-success uppercase tracking-wide">
                    AI Improved
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCopy(suggestion.improved, index)}
                    className="h-6 px-2 text-xs"
                  >
                    {copiedIndex === index ? (
                      <CheckCircle className="w-3 h-3 mr-1" />
                    ) : (
                      <Copy className="w-3 h-3 mr-1" />
                    )}
                    {copiedIndex === index ? "Copied!" : "Copy"}
                  </Button>
                </div>
                <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
                  <p className="text-sm text-foreground">{suggestion.improved}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center pt-2">
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};