import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle, FileText, Info, Table, Image, Type, Columns, FileWarning, AlertCircle, Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface FormattingIssue {
  id: string;
  type: "table" | "column" | "image" | "font" | "header" | "spacing" | "margin" | "list" | "other";
  severity: "high" | "medium" | "low";
  description: string;
  location: string;
  suggestion: string;
  fixed: boolean;
}

interface FormattingScannerProps {
  formattingIssues?: FormattingIssue[];
  readabilityScore?: number;
  className?: string;
}

export const FormattingScanner = ({
  formattingIssues: initialIssues,
  readabilityScore = 72,
  className,
}: FormattingScannerProps) => {
  // In a real app, this would be fetched from an API
  const [formattingIssues, setFormattingIssues] = useState<FormattingIssue[]>(
    initialIssues || [
      {
        id: "1",
        type: "table",
        severity: "high",
        description: "Table detected for skills section",
        location: "Page 1, Skills section",
        suggestion: "Replace the table with bullet points or a comma-separated list of skills",
        fixed: false,
      },
      {
        id: "2",
        type: "column",
        severity: "high",
        description: "Multi-column layout detected",
        location: "Throughout document",
        suggestion: "Use a single-column layout for better ATS compatibility",
        fixed: false,
      },
      {
        id: "3",
        type: "image",
        severity: "medium",
        description: "Image or graphic detected in header",
        location: "Page 1, Header",
        suggestion: "Remove images and use plain text for contact information",
        fixed: false,
      },
      {
        id: "4",
        type: "font",
        severity: "medium",
        description: "Unusual font detected (Script/Decorative)",
        location: "Page 1, Name and headings",
        suggestion: "Replace with standard fonts like Arial, Calibri, or Times New Roman",
        fixed: false,
      },
      {
        id: "5",
        type: "header",
        severity: "low",
        description: "Custom header with graphics",
        location: "Page 1, Top section",
        suggestion: "Use simple text header with name and contact information",
        fixed: false,
      },
      {
        id: "6",
        type: "spacing",
        severity: "low",
        description: "Inconsistent line spacing",
        location: "Throughout document",
        suggestion: "Use consistent line spacing (1.0-1.15) throughout the document",
        fixed: false,
      },
      {
        id: "7",
        type: "margin",
        severity: "low",
        description: "Narrow margins detected",
        location: "All pages",
        suggestion: "Use standard margins (0.75-1 inch) for better readability",
        fixed: false,
      },
    ]
  );
  
  const [activeTab, setActiveTab] = useState("issues");
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">("all");
  
  const handleFixIssue = (id: string) => {
    setFormattingIssues(prev => 
      prev.map(issue => 
        issue.id === id ? { ...issue, fixed: true } : issue
      )
    );
  };
  
  const filteredIssues = formattingIssues.filter(issue => {
    if (filter === "all") return true;
    return issue.severity === filter;
  });
  
  const fixedCount = formattingIssues.filter(issue => issue.fixed).length;
  const totalIssues = formattingIssues.length;
  const fixedPercentage = Math.round((fixedCount / totalIssues) * 100) || 0;
  
  const highSeverityCount = formattingIssues.filter(issue => issue.severity === "high").length;
  const mediumSeverityCount = formattingIssues.filter(issue => issue.severity === "medium").length;
  const lowSeverityCount = formattingIssues.filter(issue => issue.severity === "low").length;
  
  const getIssueIcon = (type: string) => {
    switch (type) {
      case "table": return <Table className="w-4 h-4" />;
      case "column": return <Columns className="w-4 h-4" />;
      case "image": return <Image className="w-4 h-4" />;
      case "font": return <Type className="w-4 h-4" />;
      case "header": return <FileText className="w-4 h-4" />;
      default: return <FileWarning className="w-4 h-4" />;
    }
  };
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "text-destructive bg-destructive/10";
      case "medium": return "text-warning bg-warning/10";
      case "low": return "text-info bg-info/10";
      default: return "text-muted-foreground bg-muted";
    }
  };
  
  const getReadabilityColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };
  
  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-success";
    if (score >= 60) return "bg-warning";
    return "bg-destructive";
  };
  
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Formatting Scanner</h3>
          <p className="text-sm text-muted-foreground">
            Detect and fix ATS readability issues in your resume
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="text-right">
            <div className="flex items-center">
              <span className={`text-2xl font-bold ${getReadabilityColor(readabilityScore)}`}>
                {readabilityScore}%
              </span>
              <span className="text-sm ml-1">Readability</span>
            </div>
            <div className="text-xs text-muted-foreground">
              {fixedCount} of {totalIssues} issues fixed
            </div>
          </div>
        </div>
      </div>
      
      <Tabs defaultValue="issues" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="issues" className="text-base">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Formatting Issues
          </TabsTrigger>
          <TabsTrigger value="guidelines" className="text-base">
            <Info className="w-4 h-4 mr-2" />
            ATS Guidelines
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="issues" className="space-y-6">
          {/* Summary Card */}
          <Card className="p-6 border border-border/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h4 className="text-lg font-semibold mb-1">Formatting Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  We found {totalIssues} issues that may affect ATS readability
                </p>
              </div>
              
              <div className="mt-4 md:mt-0">
                <div className="flex items-center space-x-2">
                  <Button 
                    variant={filter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("all")}
                    className="h-8"
                  >
                    All ({totalIssues})
                  </Button>
                  <Button 
                    variant={filter === "high" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("high")}
                    className="h-8"
                  >
                    High ({highSeverityCount})
                  </Button>
                  <Button 
                    variant={filter === "medium" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("medium")}
                    className="h-8"
                  >
                    Medium ({mediumSeverityCount})
                  </Button>
                  <Button 
                    variant={filter === "low" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("low")}
                    className="h-8"
                  >
                    Low ({lowSeverityCount})
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="space-y-1 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span>Issues Fixed</span>
                <span className="font-medium">{fixedCount}/{totalIssues}</span>
              </div>
              <Progress 
                value={fixedPercentage} 
                max={100} 
                className="h-2"
                indicatorClassName={getProgressColor(fixedPercentage)}
              />
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>ATS Readability Score</span>
                <span className="font-medium">{readabilityScore}%</span>
              </div>
              <Progress 
                value={readabilityScore} 
                max={100} 
                className="h-2"
                indicatorClassName={getProgressColor(readabilityScore)}
              />
            </div>
          </Card>
          
          {/* Issues List */}
          <div className="space-y-4">
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => (
                <Card 
                  key={issue.id} 
                  className={`border ${issue.fixed ? 'border-success/30 bg-success/5' : 'border-border/50'}`}
                >
                  <div className="p-4 md:p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start">
                        <div className={`p-2 rounded-full ${getSeverityColor(issue.severity)} mr-4`}>
                          {getIssueIcon(issue.type)}
                        </div>
                        
                        <div>
                          <div className="flex items-center mb-1">
                            <h5 className="font-semibold text-base mr-2">{issue.description}</h5>
                            <Badge className={getSeverityColor(issue.severity)}>
                              {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-2">
                            Location: {issue.location}
                          </p>
                          
                          <div className="bg-muted/50 p-3 rounded-md text-sm mb-3">
                            <p className="font-medium mb-1">Suggestion:</p>
                            <p>{issue.suggestion}</p>
                          </div>
                        </div>
                      </div>
                      
                      <Button 
                        variant={issue.fixed ? "outline" : "default"}
                        size="sm"
                        onClick={() => handleFixIssue(issue.id)}
                        disabled={issue.fixed}
                        className={`h-9 ${issue.fixed ? 'text-success border-success' : ''}`}
                      >
                        {issue.fixed ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Fixed
                          </>
                        ) : (
                          "Fix Issue"
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="text-lg font-semibold mb-2">No issues found</h4>
                <p className="text-muted-foreground">
                  {filter !== "all" 
                    ? `No ${filter} severity issues found. Try selecting a different filter.` 
                    : "No formatting issues detected in your resume."}
                </p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="guidelines" className="space-y-6">
          <Card className="p-6 border border-border/50">
            <h4 className="text-lg font-semibold mb-4">ATS-Friendly Formatting Guidelines</h4>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-base font-medium">
                  Document Format
                </AccordionTrigger>
                <AccordionContent className="text-sm space-y-2">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use standard file formats: .docx or .pdf (created from text, not scanned)</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Avoid headers, footers, page numbers, and tables</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use standard margins (0.75-1 inch on all sides)</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-base font-medium">
                  Layout & Structure
                </AccordionTrigger>
                <AccordionContent className="text-sm space-y-2">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use a single-column layout</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Avoid text boxes, columns, and tables</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use standard section headings (Experience, Education, Skills)</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use reverse chronological order for experience and education</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-base font-medium">
                  Fonts & Formatting
                </AccordionTrigger>
                <AccordionContent className="text-sm space-y-2">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use standard fonts (Arial, Calibri, Times New Roman, Helvetica)</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Font size: 10-12pt for body text, 14-16pt for headings</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use simple formatting (bold, italics) sparingly</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Avoid underlining, shadows, colors, and graphics</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-base font-medium">
                  Bullets & Lists
                </AccordionTrigger>
                <AccordionContent className="text-sm space-y-2">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use standard bullet points (•) for lists</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Avoid fancy bullet symbols or custom characters</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Keep bullet points concise (1-2 lines each)</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-base font-medium">
                  Images & Graphics
                </AccordionTrigger>
                <AccordionContent className="text-sm space-y-2">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Avoid images, logos, and graphics</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Don't use profile photos unless specifically requested</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Avoid charts, graphs, and infographics</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-6">
                <AccordionTrigger className="text-base font-medium">
                  Contact Information
                </AccordionTrigger>
                <AccordionContent className="text-sm space-y-2">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Place contact information at the top of the first page</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Include name, phone, email, and LinkedIn URL</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <p>Use text format (not icons) for contact methods</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
          
          <Card className="p-6 border border-border/50">
            <div className="flex">
              <Info className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <div>
                <h5 className="text-base font-medium mb-2">Why ATS-Friendly Formatting Matters</h5>
                <p className="text-sm text-muted-foreground">
                  Applicant Tracking Systems (ATS) scan resumes for keywords and information before a human ever sees them. 
                  Complex formatting can confuse these systems, causing them to misread or completely miss important information. 
                  Following these guidelines ensures your resume is properly parsed and all your qualifications are recognized.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};