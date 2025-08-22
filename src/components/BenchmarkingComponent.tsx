import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from "recharts";
import { ArrowUpRight, BarChart3, ChevronRight, LineChart, PieChart, Target, TrendingUp } from "lucide-react";

interface BenchmarkMetric {
  name: string;
  userScore: number;
  industryAverage: number;
  topPerformers: number;
  category: string;
}

interface IndustryData {
  name: string;
  metrics: BenchmarkMetric[];
}

interface BenchmarkingComponentProps {
  userScore?: number;
  industry?: string;
  className?: string;
}

export const BenchmarkingComponent = ({
  userScore = 78,
  industry: initialIndustry = "Software Development",
  className,
}: BenchmarkingComponentProps) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>(initialIndustry);
  const [chartType, setChartType] = useState<"bar" | "radar">("bar");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  // Mock industry data
  const industries: IndustryData[] = [
    {
      name: "Software Development",
      metrics: [
        { name: "Keyword Optimization", userScore: 72, industryAverage: 68, topPerformers: 92, category: "content" },
        { name: "Skills Match", userScore: 85, industryAverage: 70, topPerformers: 95, category: "content" },
        { name: "Experience Relevance", userScore: 78, industryAverage: 65, topPerformers: 90, category: "content" },
        { name: "ATS Readability", userScore: 80, industryAverage: 72, topPerformers: 94, category: "format" },
        { name: "Format Compliance", userScore: 92, industryAverage: 75, topPerformers: 98, category: "format" },
        { name: "Quantified Achievements", userScore: 65, industryAverage: 60, topPerformers: 88, category: "content" },
        { name: "Technical Terminology", userScore: 88, industryAverage: 72, topPerformers: 96, category: "content" },
      ],
    },
    {
      name: "Marketing",
      metrics: [
        { name: "Keyword Optimization", userScore: 75, industryAverage: 70, topPerformers: 94, category: "content" },
        { name: "Skills Match", userScore: 82, industryAverage: 68, topPerformers: 92, category: "content" },
        { name: "Experience Relevance", userScore: 70, industryAverage: 65, topPerformers: 90, category: "content" },
        { name: "ATS Readability", userScore: 85, industryAverage: 75, topPerformers: 95, category: "format" },
        { name: "Format Compliance", userScore: 90, industryAverage: 78, topPerformers: 97, category: "format" },
        { name: "Campaign Metrics", userScore: 68, industryAverage: 62, topPerformers: 90, category: "content" },
        { name: "Brand Terminology", userScore: 80, industryAverage: 70, topPerformers: 92, category: "content" },
      ],
    },
    {
      name: "Finance",
      metrics: [
        { name: "Keyword Optimization", userScore: 70, industryAverage: 72, topPerformers: 95, category: "content" },
        { name: "Skills Match", userScore: 80, industryAverage: 75, topPerformers: 94, category: "content" },
        { name: "Experience Relevance", userScore: 75, industryAverage: 70, topPerformers: 92, category: "content" },
        { name: "ATS Readability", userScore: 82, industryAverage: 78, topPerformers: 96, category: "format" },
        { name: "Format Compliance", userScore: 88, industryAverage: 80, topPerformers: 98, category: "format" },
        { name: "Financial Certifications", userScore: 90, industryAverage: 85, topPerformers: 98, category: "content" },
        { name: "Regulatory Compliance", userScore: 85, industryAverage: 82, topPerformers: 97, category: "content" },
      ],
    },
    {
      name: "Healthcare",
      metrics: [
        { name: "Keyword Optimization", userScore: 68, industryAverage: 65, topPerformers: 90, category: "content" },
        { name: "Skills Match", userScore: 78, industryAverage: 72, topPerformers: 92, category: "content" },
        { name: "Experience Relevance", userScore: 82, industryAverage: 75, topPerformers: 94, category: "content" },
        { name: "ATS Readability", userScore: 75, industryAverage: 70, topPerformers: 92, category: "format" },
        { name: "Format Compliance", userScore: 85, industryAverage: 78, topPerformers: 96, category: "format" },
        { name: "Medical Terminology", userScore: 92, industryAverage: 85, topPerformers: 98, category: "content" },
        { name: "Certification Highlights", userScore: 88, industryAverage: 80, topPerformers: 97, category: "content" },
      ],
    },
  ];
  
  const selectedIndustryData = industries.find(ind => ind.name === selectedIndustry) || industries[0];
  
  const categories = ["all", ...Array.from(new Set(selectedIndustryData.metrics.map(m => m.category)))];
  
  const filteredMetrics = selectedIndustryData.metrics.filter(metric => {
    if (selectedCategory === "all") return true;
    return metric.category === selectedCategory;
  });
  
  // Calculate overall performance
  const userAverage = Math.round(
    filteredMetrics.reduce((sum, metric) => sum + metric.userScore, 0) / filteredMetrics.length
  );
  
  const industryAverage = Math.round(
    filteredMetrics.reduce((sum, metric) => sum + metric.industryAverage, 0) / filteredMetrics.length
  );
  
  const topPerformersAverage = Math.round(
    filteredMetrics.reduce((sum, metric) => sum + metric.topPerformers, 0) / filteredMetrics.length
  );
  
  // Prepare chart data
  const chartData = filteredMetrics.map(metric => ({
    name: metric.name,
    "Your Score": metric.userScore,
    "Industry Average": metric.industryAverage,
    "Top Performers": metric.topPerformers,
  }));
  
  // Calculate performance status
  const getPerformanceStatus = (userScore: number, industryAvg: number) => {
    const diff = userScore - industryAvg;
    if (diff >= 10) return { label: "Excellent", color: "text-success" };
    if (diff >= 5) return { label: "Above Average", color: "text-success/80" };
    if (diff >= -5) return { label: "Average", color: "text-warning" };
    if (diff >= -10) return { label: "Below Average", color: "text-warning/80" };
    return { label: "Needs Improvement", color: "text-destructive" };
  };
  
  const overallStatus = getPerformanceStatus(userAverage, industryAverage);
  
  // Get improvement recommendations
  const getImprovementAreas = () => {
    return filteredMetrics
      .filter(metric => metric.userScore < metric.industryAverage)
      .sort((a, b) => (a.userScore - a.industryAverage) - (b.userScore - b.industryAverage))
      .slice(0, 3);
  };
  
  const improvementAreas = getImprovementAreas();
  
  // Get strengths
  const getStrengths = () => {
    return filteredMetrics
      .filter(metric => metric.userScore > metric.industryAverage + 5)
      .sort((a, b) => (b.userScore - b.industryAverage) - (a.userScore - a.industryAverage))
      .slice(0, 3);
  };
  
  const strengths = getStrengths();
  
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Industry Benchmarking</h3>
          <p className="text-sm text-muted-foreground">
            Compare your resume performance against industry standards
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Industry Selector */}
        <Card className="p-4 border border-border/50">
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Industry</label>
            <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((ind) => (
                  <SelectItem key={ind.name} value={ind.name}>
                    {ind.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>
        
        {/* Chart Type Selector */}
        <Card className="p-4 border border-border/50">
          <div className="space-y-2">
            <label className="text-sm font-medium">Chart Type</label>
            <div className="flex space-x-2">
              <Button 
                variant={chartType === "bar" ? "default" : "outline"}
                size="sm"
                className="flex-1"
                onClick={() => setChartType("bar")}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Bar Chart
              </Button>
              <Button 
                variant={chartType === "radar" ? "default" : "outline"}
                size="sm"
                className="flex-1"
                onClick={() => setChartType("radar")}
              >
                <PieChart className="w-4 h-4 mr-2" />
                Radar Chart
              </Button>
            </div>
          </div>
        </Card>
        
        {/* Category Filter */}
        <Card className="p-4 border border-border/50">
          <div className="space-y-2">
            <label className="text-sm font-medium">Filter by Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button 
                  key={category} 
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="h-8"
                >
                  {category === "all" ? "All Metrics" : category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </div>
      
      {/* Performance Summary */}
      <Card className="p-6 border border-border/50 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold">Performance Summary</h4>
          <Badge className={`${overallStatus.color} bg-background border-none`}>
            {overallStatus.label}
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Your Average</span>
              <span className="text-lg font-bold">{userAverage}%</span>
            </div>
            <Progress value={userAverage} max={100} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Industry Average</span>
              <span className="text-lg font-bold">{industryAverage}%</span>
            </div>
            <Progress value={industryAverage} max={100} className="h-2 bg-muted/50" indicatorClassName="bg-muted-foreground/50" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Top Performers</span>
              <span className="text-lg font-bold">{topPerformersAverage}%</span>
            </div>
            <Progress value={topPerformersAverage} max={100} className="h-2 bg-muted/50" indicatorClassName="bg-success/80" />
          </div>
        </div>
      </Card>
      
      {/* Visualization */}
      <Card className="p-6 border border-border/50 mb-6">
        <h4 className="text-lg font-semibold mb-4">Performance Visualization</h4>
        
        <div className="w-full h-[400px]">
          {chartType === "bar" ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 70 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Your Score" fill="hsl(var(--primary))" />
                <Bar dataKey="Industry Average" fill="hsl(var(--muted-foreground))" />
                <Bar dataKey="Top Performers" fill="hsl(var(--success))" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Your Score" dataKey="Your Score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                <Radar name="Industry Average" dataKey="Industry Average" stroke="hsl(var(--muted-foreground))" fill="hsl(var(--muted-foreground))" fillOpacity={0.6} />
                <Radar name="Top Performers" dataKey="Top Performers" stroke="hsl(var(--success))" fill="hsl(var(--success))" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </div>
      </Card>
      
      {/* Improvement Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 border border-border/50">
          <h4 className="text-lg font-semibold mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-warning" />
            Areas for Improvement
          </h4>
          
          {improvementAreas.length > 0 ? (
            <div className="space-y-4">
              {improvementAreas.map((area, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/30 bg-card/50">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium">{area.name}</h5>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-background border-none text-destructive/80">
                        {area.userScore}%
                      </Badge>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      <Badge variant="outline" className="bg-background border-none text-muted-foreground">
                        {area.industryAverage}%
                      </Badge>
                    </div>
                  </div>
                  
                  <Progress 
                    value={area.userScore} 
                    max={100} 
                    className="h-2 mb-3"
                  />
                  
                  <p className="text-sm text-muted-foreground">
                    {getImprovementTip(area.name, area.userScore, area.industryAverage)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">Great job! You're performing at or above industry average in all metrics.</p>
            </div>
          )}
        </Card>
        
        {/* Strengths */}
        <Card className="p-6 border border-border/50">
          <h4 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-success" />
            Your Strengths
          </h4>
          
          {strengths.length > 0 ? (
            <div className="space-y-4">
              {strengths.map((strength, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/30 bg-card/50">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium">{strength.name}</h5>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-background border-none text-success">
                        {strength.userScore}%
                      </Badge>
                      <ArrowUpRight className="w-4 h-4 text-success" />
                      <Badge variant="outline" className="bg-background border-none text-muted-foreground">
                        {strength.industryAverage}%
                      </Badge>
                    </div>
                  </div>
                  
                  <Progress 
                    value={strength.userScore} 
                    max={100} 
                    className="h-2 mb-3"
                    indicatorClassName="bg-success"
                  />
                  
                  <p className="text-sm text-muted-foreground">
                    {getStrengthTip(strength.name, strength.userScore, strength.industryAverage)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">Keep improving! You haven't yet developed significant strengths compared to industry averages.</p>
            </div>
          )}
        </Card>
      </div>
      
      {/* Detailed Metrics Table */}
      <Card className="p-6 border border-border/50">
        <h4 className="text-lg font-semibold mb-4">Detailed Metrics</h4>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-3 px-4 font-medium">Metric</th>
                <th className="text-center py-3 px-4 font-medium">Your Score</th>
                <th className="text-center py-3 px-4 font-medium">Industry Avg</th>
                <th className="text-center py-3 px-4 font-medium">Top Performers</th>
                <th className="text-center py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredMetrics.map((metric, index) => {
                const status = getPerformanceStatus(metric.userScore, metric.industryAverage);
                return (
                  <tr key={index} className="border-b border-border/30">
                    <td className="py-3 px-4">{metric.name}</td>
                    <td className="text-center py-3 px-4 font-medium">{metric.userScore}%</td>
                    <td className="text-center py-3 px-4 text-muted-foreground">{metric.industryAverage}%</td>
                    <td className="text-center py-3 px-4 text-muted-foreground">{metric.topPerformers}%</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant="outline" className={`${status.color} border-none`}>
                        {status.label}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// Helper function to generate improvement tips
function getImprovementTip(metricName: string, userScore: number, industryAvg: number): string {
  const gap = industryAvg - userScore;
  
  switch (metricName.toLowerCase()) {
    case "keyword optimization":
      return `Your resume is ${gap.toFixed(0)}% below industry average. Add more relevant keywords from the job description and industry terminology.`;
    case "skills match":
      return `Your skills section is ${gap.toFixed(0)}% below average. Highlight more relevant technical and soft skills that match the job requirements.`;
    case "experience relevance":
      return `Your experience descriptions are ${gap.toFixed(0)}% below average. Focus on achievements and responsibilities that directly relate to the target role.`;
    case "ats readability":
      return `Your resume's ATS compatibility is ${gap.toFixed(0)}% below average. Use a cleaner format with standard headings and avoid complex layouts or graphics.`;
    case "format compliance":
      return `Your resume format is ${gap.toFixed(0)}% below standard. Ensure consistent spacing, fonts, and section organization for better ATS parsing.`;
    case "quantified achievements":
      return `You're ${gap.toFixed(0)}% below average in quantifying results. Add more specific metrics, percentages, and numbers to demonstrate impact.`;
    case "technical terminology":
      return `Your use of technical terms is ${gap.toFixed(0)}% below industry standard. Include more specific technologies, methodologies, and industry-specific terminology.`;
    case "campaign metrics":
      return `Your marketing metrics are ${gap.toFixed(0)}% below average. Include more specific campaign results, ROI figures, and growth metrics.`;
    case "brand terminology":
      return `Your brand language is ${gap.toFixed(0)}% below industry standard. Include more specific brand strategy terms and marketing concepts.`;
    case "financial certifications":
      return `Your financial credentials are ${gap.toFixed(0)}% below industry average. Highlight relevant certifications and specialized financial knowledge.`;
    case "regulatory compliance":
      return `Your regulatory knowledge appears ${gap.toFixed(0)}% below standard. Emphasize experience with relevant regulations and compliance frameworks.`;
    case "medical terminology":
      return `Your medical vocabulary is ${gap.toFixed(0)}% below industry average. Include more specific medical terms, procedures, and healthcare concepts.`;
    case "certification highlights":
      return `Your certifications are ${gap.toFixed(0)}% below industry standard. Prominently feature relevant healthcare certifications and specialized training.`;
    default:
      return `This area is ${gap.toFixed(0)}% below industry average. Focus on improving this aspect to better align with industry expectations.`;
  }
}

// Helper function to generate strength tips
function getStrengthTip(metricName: string, userScore: number, industryAvg: number): string {
  const advantage = userScore - industryAvg;
  
  switch (metricName.toLowerCase()) {
    case "keyword optimization":
      return `Excellent keyword usage! Your resume is ${advantage.toFixed(0)}% above industry average, making it highly visible to ATS systems.`;
    case "skills match":
      return `Strong skills presentation! You're ${advantage.toFixed(0)}% above average in showcasing relevant skills that employers are seeking.`;
    case "experience relevance":
      return `Outstanding experience descriptions! Your relevant experience is ${advantage.toFixed(0)}% above industry standard, clearly demonstrating fit.`;
    case "ats readability":
      return `Superior ATS compatibility! Your resume is ${advantage.toFixed(0)}% more readable by ATS systems than industry average.`;
    case "format compliance":
      return `Excellent formatting! Your resume structure is ${advantage.toFixed(0)}% above standard, ensuring optimal parsing by recruitment systems.`;
    case "quantified achievements":
      return `Impressive metrics! You're ${advantage.toFixed(0)}% above average in quantifying your achievements, making your impact clear.`;
    case "technical terminology":
      return `Expert terminology usage! Your technical language is ${advantage.toFixed(0)}% above industry standard, demonstrating deep domain knowledge.`;
    case "campaign metrics":
      return `Outstanding campaign results! Your marketing metrics are ${advantage.toFixed(0)}% above average, clearly showcasing your impact.`;
    case "brand terminology":
      return `Excellent brand language! Your marketing terminology is ${advantage.toFixed(0)}% above industry standard, showing marketing expertise.`;
    case "financial certifications":
      return `Impressive credentials! Your financial certifications are ${advantage.toFixed(0)}% above industry average, highlighting your expertise.`;
    case "regulatory compliance":
      return `Strong compliance knowledge! Your regulatory expertise is ${advantage.toFixed(0)}% above standard, a valuable differentiator.`;
    case "medical terminology":
      return `Expert medical vocabulary! Your healthcare terminology is ${advantage.toFixed(0)}% above industry average, demonstrating specialized knowledge.`;
    case "certification highlights":
      return `Outstanding credentials! Your healthcare certifications are ${advantage.toFixed(0)}% above industry standard, showcasing your qualifications.`;
    default:
      return `Excellent performance! This area is ${advantage.toFixed(0)}% above industry average, giving you a competitive advantage.`;
  }
}