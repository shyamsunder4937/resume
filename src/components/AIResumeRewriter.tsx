import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, X, Sparkles, ArrowRight, Copy, Wand2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface BulletPoint {
  id: string;
  original: string;
  improved: string;
  accepted: boolean;
  section: string;
  impact: "high" | "medium" | "low";
  reason: string;
}

interface AIResumeRewriterProps {
  suggestions?: BulletPoint[];
  className?: string;
}

export const AIResumeRewriter = ({ suggestions: initialSuggestions, className }: AIResumeRewriterProps) => {
  // In a real app, this would be fetched from an API
  const [suggestions, setSuggestions] = useState<BulletPoint[]>(
    initialSuggestions || [
      {
        id: "1",
        section: "Professional Summary",
        original: "Experienced software developer with skills in web development.",
        improved: "Results-driven Full Stack Developer with 5+ years of expertise building scalable web applications using React, Node.js, and modern JavaScript frameworks, delivering solutions that improved user engagement by 40% and reduced load times by 60%.",
        accepted: false,
        impact: "high",
        reason: "Added specific technologies, quantified achievements, and used stronger action verbs"
      },
      {
        id: "2",
        section: "Work Experience",
        original: "Developed features for the company website.",
        improved: "Engineered and deployed 12+ critical features for the company's e-commerce platform, resulting in a 28% increase in conversion rate and $1.2M additional annual revenue.",
        accepted: false,
        impact: "high",
        reason: "Quantified business impact and used stronger action verbs"
      },
      {
        id: "3",
        section: "Work Experience",
        original: "Worked with a team to fix bugs.",
        improved: "Led cross-functional team of 5 developers to identify and resolve 40+ critical bugs, reducing customer-reported issues by 65% and improving application stability score from 82% to 97%.",
        accepted: false,
        impact: "medium",
        reason: "Added team size, quantified results, and used leadership language"
      },
      {
        id: "4",
        section: "Skills",
        original: "Proficient in JavaScript and React.",
        improved: "Advanced expertise in JavaScript (ES6+), React.js ecosystem (Redux, Hooks, Context API), with proven ability to architect complex SPAs serving 100K+ daily users.",
        accepted: false,
        impact: "medium",
        reason: "Added specific technical details and demonstrated scale of impact"
      },
      {
        id: "5",
        section: "Projects",
        original: "Created a personal portfolio website.",
        improved: "Designed and developed a responsive portfolio website using React, Tailwind CSS, and Framer Motion, implementing CI/CD pipeline with GitHub Actions, resulting in 99/100 PageSpeed score.",
        accepted: false,
        impact: "low",
        reason: "Added specific technologies and measurable performance metrics"
      }
    ]
  );
  
  const [customBulletPoint, setCustomBulletPoint] = useState("");
  const [showAcceptedOnly, setShowAcceptedOnly] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("all");
  
  const sections = ["all", ...Array.from(new Set(suggestions.map(s => s.section)))];
  
  const filteredSuggestions = suggestions.filter(suggestion => {
    if (showAcceptedOnly && !suggestion.accepted) return false;
    if (activeSection !== "all" && suggestion.section !== activeSection) return false;
    return true;
  });
  
  const handleAccept = (id: string) => {
    setSuggestions(prev => 
      prev.map(suggestion => 
        suggestion.id === id ? { ...suggestion, accepted: true } : suggestion
      )
    );
    
    toast({
      title: "Suggestion Accepted",
      description: "The improved bullet point has been added to your resume",
    });
  };
  
  const handleReject = (id: string) => {
    setSuggestions(prev => 
      prev.map(suggestion => 
        suggestion.id === id ? { ...suggestion, accepted: false } : suggestion
      )
    );
    
    toast({
      title: "Suggestion Rejected",
      description: "The original text will be kept in your resume",
    });
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    
    toast({
      title: "Copied to Clipboard",
      description: "The text has been copied to your clipboard",
    });
  };
  
  const handleCustomRewrite = () => {
    if (!customBulletPoint.trim()) {
      toast({
        title: "Empty Input",
        description: "Please enter a bullet point to rewrite",
        variant: "destructive",
      });
      return;
    }
    
    // In a real app, this would call an API to get AI suggestions
    // For demo purposes, we'll just add a mock improved version
    const newId = (suggestions.length + 1).toString();
    const newSuggestion: BulletPoint = {
      id: newId,
      section: "Custom",
      original: customBulletPoint,
      improved: `${customBulletPoint.replace(/^(developed|created|worked on|managed|helped with)/i, "Spearheaded")} resulting in 30% improvement in efficiency and significant cost savings.`,
      accepted: false,
      impact: "medium",
      reason: "Added measurable impact and used stronger action verbs"
    };
    
    setSuggestions(prev => [...prev, newSuggestion]);
    setCustomBulletPoint("");
    setActiveSection("Custom");
    
    toast({
      title: "New Suggestion Created",
      description: "Your bullet point has been rewritten with stronger language",
    });
  };
  
  const getImpactColor = (impact: "high" | "medium" | "low") => {
    switch (impact) {
      case "high": return "text-success";
      case "medium": return "text-warning";
      case "low": return "text-info";
      default: return "text-muted-foreground";
    }
  };
  
  const acceptedCount = suggestions.filter(s => s.accepted).length;
  
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">AI Resume Rewriter</h3>
          <p className="text-sm text-muted-foreground">
            Transform your bullet points with impactful, action-oriented language
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Switch 
            id="show-accepted" 
            checked={showAcceptedOnly}
            onCheckedChange={setShowAcceptedOnly}
          />
          <Label htmlFor="show-accepted">Show Accepted Only</Label>
        </div>
      </div>
      
      {/* Custom Rewrite Section */}
      <Card className="p-6 mb-8 border border-border/50 bg-card/50">
        <h4 className="text-lg font-semibold mb-4 flex items-center">
          <Wand2 className="w-5 h-5 mr-2 text-primary" />
          Rewrite Your Own Bullet Point
        </h4>
        
        <div className="space-y-4">
          <Textarea
            placeholder="Paste a bullet point from your resume that you'd like to improve..."
            value={customBulletPoint}
            onChange={(e) => setCustomBulletPoint(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          
          <Button 
            onClick={handleCustomRewrite}
            className="w-full flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Improved Version</span>
          </Button>
        </div>
      </Card>
      
      {/* Section Tabs */}
      <div className="mb-6">
        <TabsList className="w-full overflow-x-auto flex flex-nowrap justify-start p-1 bg-muted/30 rounded-lg border border-border/50">
          {sections.map((section) => (
            <TabsTrigger
              key={section}
              value={section}
              onClick={() => setActiveSection(section)}
              className={`px-4 py-2 whitespace-nowrap ${activeSection === section ? 'bg-primary text-primary-foreground' : ''}`}
            >
              {section === "all" ? "All Sections" : section}
              {section !== "all" && (
                <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full bg-muted-foreground/20">
                  {suggestions.filter(s => s.section === section).length}
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      
      {/* Suggestions */}
      <div className="space-y-6">
        {filteredSuggestions.length > 0 ? (
          filteredSuggestions.map((suggestion) => (
            <Card 
              key={suggestion.id} 
              className={`p-6 border transition-all duration-300 ${suggestion.accepted ? 'border-success/50 bg-success/5' : 'border-border/50 hover:border-primary/30'}`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{suggestion.section}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getImpactColor(suggestion.impact)} bg-muted/50`}>
                      {suggestion.impact === "high" ? "High Impact" : suggestion.impact === "medium" ? "Medium Impact" : "Low Impact"}
                    </span>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleCopy(suggestion.improved)}
                    className="h-8 px-2"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">Original</p>
                    <div className="p-3 rounded-md bg-muted/30 text-sm">
                      {suggestion.original}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground flex items-center">
                      <Sparkles className="w-3 h-3 mr-1 text-primary" />
                      AI Improved
                    </p>
                    <div className="p-3 rounded-md bg-primary/5 border border-primary/10 text-sm">
                      {suggestion.improved}
                    </div>
                  </div>
                </div>
                
                <div className="pt-2 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">Why it's better:</span> {suggestion.reason}
                    </p>
                    
                    <div className="flex space-x-2">
                      {!suggestion.accepted ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAccept(suggestion.id)}
                          className="h-8 border-success text-success hover:bg-success/10 hover:text-success"
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Accept
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReject(suggestion.id)}
                          className="h-8 border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <X className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {showAcceptedOnly 
                ? "No accepted suggestions yet. Accept some suggestions to see them here." 
                : "No suggestions found for this section."}
            </p>
          </div>
        )}
      </div>
      
      {/* Summary Footer */}
      <div className="mt-8 p-4 rounded-lg bg-muted/30 border border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">
              {acceptedCount} of {suggestions.length} suggestions accepted
            </p>
            <p className="text-xs text-muted-foreground">
              Accepted suggestions will be incorporated into your resume
            </p>
          </div>
          
          <Button 
            variant="default" 
            size="sm"
            onClick={() => {
              toast({
                title: "Resume Updated",
                description: `Your resume has been updated with ${acceptedCount} improved bullet points`,
              });
            }}
            className="flex items-center space-x-2"
            disabled={acceptedCount === 0}
          >
            <span>Update Resume</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};