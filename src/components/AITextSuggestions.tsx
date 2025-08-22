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
    <div className={cn("space-y-8", className)}>
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-warning rounded-2xl mb-4 shadow-card">
          <Lightbulb className="w-7 h-7 text-warning-foreground" />
        </div>
        <h3 className="text-2xl font-bold text-gradient-warning mb-2">AI Text Improvements</h3>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Transform your content with AI-powered enhancements for maximum impact
        </p>
      </div>

      <div className="space-y-8">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="group relative bg-gradient-card border border-border/50 rounded-2xl p-8 space-y-6 shadow-card hover:shadow-strong transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                  <h4 className="text-xl font-bold text-foreground">{suggestion.section}</h4>
                </div>
                <p className="text-base text-muted-foreground pl-5">{suggestion.reason}</p>
              </div>
              <Badge className={cn("text-sm px-3 py-1 font-semibold", getImpactColor(suggestion.impact))}>
                {suggestion.impact} impact
              </Badge>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Original */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-lg bg-muted/50 flex items-center justify-center">
                    <span className="text-xs font-bold text-muted-foreground">1</span>
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Original Text
                  </span>
                </div>
                <div className="relative p-6 bg-muted/30 border border-muted rounded-xl">
                  <p className="text-base text-foreground/80 leading-relaxed">{suggestion.original}</p>
                  <div className="absolute top-3 right-3 w-3 h-3 bg-muted rounded-full"></div>
                </div>
              </div>

              {/* Improved */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-lg bg-success/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-success">2</span>
                    </div>
                    <span className="text-sm font-semibold text-success uppercase tracking-wider">
                      AI Enhanced
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopy(suggestion.improved, index)}
                    className="h-8 px-3 text-sm font-medium border-success/20 text-success hover:bg-success/10"
                  >
                    {copiedIndex === index ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Text
                      </>
                    )}
                  </Button>
                </div>
                <div className="relative p-6 bg-success/5 border border-success/20 rounded-xl">
                  <p className="text-base text-foreground leading-relaxed">{suggestion.improved}</p>
                  <div className="absolute top-3 right-3 w-3 h-3 bg-success rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center pt-4">
              <div className="flex items-center space-x-2 text-primary">
                <div className="w-8 h-0.5 bg-gradient-primary rounded-full"></div>
                <ArrowRight className="w-5 h-5" />
                <div className="w-8 h-0.5 bg-gradient-primary rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};