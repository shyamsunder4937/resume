import { useState, useEffect } from "react";
import { Check, X, Filter, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface KeywordMatch {
  keyword: string;
  matched: boolean;
  importance: "high" | "medium" | "low";
  category: "technical" | "soft" | "industry" | "other";
}

interface KeywordGapAnalyzerProps {
  resumeText?: string;
  jobDescription?: string;
  preAnalyzedKeywords?: KeywordMatch[];
  className?: string;
}

export const KeywordGapAnalyzer = ({
  resumeText,
  jobDescription,
  preAnalyzedKeywords,
  className,
}: KeywordGapAnalyzerProps) => {
  const [keywords, setKeywords] = useState<KeywordMatch[]>([]);
  const [activeFilter, setActiveFilter] = useState<"all" | "matched" | "missing">("all");
  const [activeCategory, setActiveCategory] = useState<"all" | "technical" | "soft" | "industry" | "other">("all");
  const [viewMode, setViewMode] = useState<"list" | "cloud">("list");

  useEffect(() => {
    if (preAnalyzedKeywords) {
      setKeywords(preAnalyzedKeywords);
    } else if (resumeText && jobDescription) {
      // In a real implementation, this would be an API call to analyze the text
      // For now, we'll use a mock implementation
      const mockAnalysis = analyzeKeywords(resumeText, jobDescription);
      setKeywords(mockAnalysis);
    }
  }, [resumeText, jobDescription, preAnalyzedKeywords]);

  // Mock function to analyze keywords - in a real app, this would be more sophisticated
  const analyzeKeywords = (resumeText: string, jobDescription: string): KeywordMatch[] => {
    // This is a simplified mock implementation
    const mockKeywords: KeywordMatch[] = [
      { keyword: "React", matched: true, importance: "high", category: "technical" },
      { keyword: "TypeScript", matched: true, importance: "high", category: "technical" },
      { keyword: "Node.js", matched: false, importance: "high", category: "technical" },
      { keyword: "AWS", matched: false, importance: "medium", category: "technical" },
      { keyword: "Docker", matched: false, importance: "medium", category: "technical" },
      { keyword: "CI/CD", matched: true, importance: "medium", category: "technical" },
      { keyword: "Team Leadership", matched: true, importance: "medium", category: "soft" },
      { keyword: "Agile", matched: true, importance: "high", category: "industry" },
      { keyword: "Scrum", matched: false, importance: "medium", category: "industry" },
      { keyword: "Problem Solving", matched: true, importance: "medium", category: "soft" },
      { keyword: "Communication", matched: true, importance: "medium", category: "soft" },
      { keyword: "Project Management", matched: false, importance: "low", category: "soft" },
      { keyword: "REST API", matched: true, importance: "high", category: "technical" },
      { keyword: "GraphQL", matched: false, importance: "low", category: "technical" },
      { keyword: "MongoDB", matched: true, importance: "medium", category: "technical" },
      { keyword: "PostgreSQL", matched: false, importance: "medium", category: "technical" },
      { keyword: "Microservices", matched: false, importance: "medium", category: "technical" },
      { keyword: "DevOps", matched: false, importance: "medium", category: "technical" },
    ];
    return mockKeywords;
  };

  const filteredKeywords = keywords.filter((keyword) => {
    const matchFilter =
      activeFilter === "all" ||
      (activeFilter === "matched" && keyword.matched) ||
      (activeFilter === "missing" && !keyword.matched);

    const categoryFilter =
      activeCategory === "all" || keyword.category === activeCategory;

    return matchFilter && categoryFilter;
  });

  const matchedCount = keywords.filter((k) => k.matched).length;
  const missingCount = keywords.filter((k) => !k.matched).length;
  const matchPercentage = keywords.length > 0 ? Math.round((matchedCount / keywords.length) * 100) : 0;

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "medium":
        return "bg-warning/10 text-warning border-warning/20";
      case "low":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getKeywordSize = (importance: string) => {
    switch (importance) {
      case "high":
        return "text-lg font-semibold";
      case "medium":
        return "text-base font-medium";
      case "low":
        return "text-sm";
      default:
        return "text-sm";
    }
  };

  return (
    <div className={cn("space-y-8", className)}>
      <div className="flex items-center justify-between">
        <div className="text-center flex-1">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-primary rounded-2xl mb-4 shadow-card">
            <Tag className="w-7 h-7 text-primary-foreground" />
          </div>
          <h3 className="text-2xl font-bold text-gradient mb-2">Keyword Gap Analysis</h3>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            AI-powered comparison of your resume keywords with job requirements
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="h-10 px-4 font-semibold"
          >
            List View
          </Button>
          <Button
            variant={viewMode === "cloud" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("cloud")}
            className="h-10 px-4 font-semibold"
          >
            Cloud View
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group bg-gradient-card border border-border/50 rounded-2xl p-6 shadow-card hover:shadow-strong transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-success/10 rounded-2xl flex items-center justify-center">
                <Check className="w-6 h-6 text-success" />
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">Matched Keywords</span>
                <p className="text-sm text-muted-foreground">Found in your resume</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-success">{matchedCount}</div>
              <Badge variant="outline" className="bg-success/10 text-success border-success/20 text-xs">
                Found
              </Badge>
            </div>
          </div>
        </div>

        <div className="group bg-gradient-card border border-border/50 rounded-2xl p-6 shadow-card hover:shadow-strong transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-destructive/10 rounded-2xl flex items-center justify-center">
                <X className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">Missing Keywords</span>
                <p className="text-sm text-muted-foreground">Opportunities to add</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-destructive">{missingCount}</div>
              <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 text-xs">
                Missing
              </Badge>
            </div>
          </div>
        </div>

        <div className="group bg-gradient-card border border-border/50 rounded-2xl p-6 shadow-card hover:shadow-strong transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Filter className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">Match Rate</span>
                <p className="text-sm text-muted-foreground">Overall compatibility</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{matchPercentage}%</div>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
                Score
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            variant={activeFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter("all")}
            className="h-10 px-6 font-semibold"
          >
            All Keywords
          </Button>
          <Button
            variant={activeFilter === "matched" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter("matched")}
            className="h-10 px-6 font-semibold"
          >
            <Check className="w-4 h-4 mr-2 text-success" />
            Matched
          </Button>
          <Button
            variant={activeFilter === "missing" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter("missing")}
            className="h-10 px-6 font-semibold"
          >
            <X className="w-4 h-4 mr-2 text-destructive" />
            Missing
          </Button>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5 h-12 bg-muted/30 rounded-2xl p-2 border border-border/50 gap-1">
            <TabsTrigger value="all" onClick={() => setActiveCategory("all")} className="rounded-xl font-semibold">
              All Categories
            </TabsTrigger>
            <TabsTrigger value="technical" onClick={() => setActiveCategory("technical")} className="rounded-xl font-semibold">
              Technical
            </TabsTrigger>
            <TabsTrigger value="soft" onClick={() => setActiveCategory("soft")} className="rounded-xl font-semibold">
              Soft Skills
            </TabsTrigger>
            <TabsTrigger value="industry" onClick={() => setActiveCategory("industry")} className="rounded-xl font-semibold">
              Industry
            </TabsTrigger>
            <TabsTrigger value="other" onClick={() => setActiveCategory("other")} className="rounded-xl font-semibold">
              Other
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {viewMode === "list" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {filteredKeywords.map((keyword, index) => (
              <div
                key={keyword.keyword}
                className="group relative bg-gradient-card border border-border/50 rounded-2xl p-5 hover:shadow-card transition-all duration-300 animate-fade-in-up hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        keyword.matched 
                          ? 'bg-success/10' 
                          : 'bg-destructive/10'
                      }`}>
                        {keyword.matched ? (
                          <Check className="w-4 h-4 text-success" />
                        ) : (
                          <X className="w-4 h-4 text-destructive" />
                        )}
                      </div>
                      <div>
                        <h5 className="font-bold text-base text-foreground">{keyword.keyword}</h5>
                        <p className="text-xs text-muted-foreground capitalize">{keyword.category}</p>
                      </div>
                    </div>
                    <Badge className={cn("text-xs font-semibold px-2 py-1", getImportanceColor(keyword.importance))}>
                      {keyword.importance}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {keyword.matched && (
                        <Badge variant="outline" className="text-xs font-semibold text-success border-success/20 bg-success/5">
                          ✓ Matched
                        </Badge>
                      )}
                      {!keyword.matched && (
                        <Badge variant="outline" className="text-xs font-semibold text-destructive border-destructive/20 bg-destructive/5">
                          Missing
                        </Badge>
                      )}
                    </div>
                    {!keyword.matched && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-7 px-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 border-primary/20 text-primary hover:bg-primary/10"
                      >
                        Add to Resume
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 shadow-card">
            <div className="text-center mb-6">
              <h4 className="text-lg font-bold text-foreground mb-2">Keyword Cloud View</h4>
              <p className="text-sm text-muted-foreground">Keywords sized by importance, colored by match status</p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              {filteredKeywords.map((keyword) => (
                <span
                  key={keyword.keyword}
                  className={cn(
                    "inline-block px-4 py-2 rounded-2xl transition-all duration-300 hover:scale-110 cursor-pointer font-semibold shadow-sm",
                    getKeywordSize(keyword.importance),
                    keyword.matched
                      ? "bg-success/10 text-success border border-success/20 hover:bg-success/20"
                      : "bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20"
                  )}
                >
                  {keyword.matched ? "✓ " : "✗ "}
                  {keyword.keyword}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};