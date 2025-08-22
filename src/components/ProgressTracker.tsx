import { useState, useEffect } from "react";
import { format } from "date-fns";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Calendar, List } from "lucide-react";

interface AnalysisHistory {
  date: Date;
  score: number;
  jobTitle?: string;
}

interface ProgressTrackerProps {
  currentScore: number;
  className?: string;
}

export const ProgressTracker = ({ currentScore, className }: ProgressTrackerProps) => {
  // In a real app, this would be fetched from an API or local storage
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisHistory[]>([]);
  const [viewMode, setViewMode] = useState<"chart" | "list">("chart");

  useEffect(() => {
    // Mock data - in a real app, this would be loaded from storage or API
    const mockHistory: AnalysisHistory[] = [
      { date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), score: 62, jobTitle: "Junior Developer" },
      { date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000), score: 68, jobTitle: "Frontend Developer" },
      { date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000), score: 71, jobTitle: "React Developer" },
      { date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), score: 74, jobTitle: "Full Stack Developer" },
      { date: new Date(), score: currentScore, jobTitle: "Senior Developer" },
    ];
    
    setAnalysisHistory(mockHistory);
  }, [currentScore]);

  // Format data for Recharts
  const chartData = analysisHistory.map(item => ({
    date: format(item.date, "MMM d"),
    score: item.score,
    jobTitle: item.jobTitle,
  }));

  // Calculate improvement from first to current score
  const calculateImprovement = () => {
    if (analysisHistory.length < 2) return 0;
    const firstScore = analysisHistory[0].score;
    const currentScore = analysisHistory[analysisHistory.length - 1].score;
    return currentScore - firstScore;
  };

  const improvement = calculateImprovement();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Card className="p-3 shadow-lg border border-border/50 bg-card/90 backdrop-blur-sm">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-base font-bold text-primary">
            Score: {payload[0].value}
          </p>
          <p className="text-xs text-muted-foreground">
            {payload[0].payload.jobTitle}
          </p>
        </Card>
      );
    }
    return null;
  };

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Progress Tracker</h3>
          <p className="text-sm text-muted-foreground">
            Track your ATS score improvements over time
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant={viewMode === "chart" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("chart")}
            className="flex items-center space-x-1"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Chart</span>
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="flex items-center space-x-1"
          >
            <List className="w-4 h-4" />
            <span>List</span>
          </Button>
        </div>
      </div>

      {improvement !== 0 && (
        <div className={`p-3 rounded-lg mb-4 text-sm font-medium ${improvement > 0 ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>
              {improvement > 0 
                ? `You've improved your ATS score by ${improvement} points!` 
                : `Your ATS score has decreased by ${Math.abs(improvement)} points.`}
            </span>
          </div>
        </div>
      )}

      {viewMode === "chart" ? (
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 20, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis 
                dataKey="date" 
                stroke="#6B7280" 
                fontSize={12} 
                tickLine={false} 
                axisLine={{ stroke: "#374151", opacity: 0.3 }} 
              />
              <YAxis 
                domain={[0, 100]} 
                stroke="#6B7280" 
                fontSize={12} 
                tickLine={false} 
                axisLine={{ stroke: "#374151", opacity: 0.3 }} 
                tickFormatter={(value) => `${value}`} 
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#8B5CF6" 
                strokeWidth={3} 
                dot={{ stroke: "#8B5CF6", strokeWidth: 2, r: 4, fill: "#1F2937" }} 
                activeDot={{ r: 6, stroke: "#8B5CF6", strokeWidth: 2, fill: "#8B5CF6" }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {analysisHistory.map((item, index) => (
            <Card key={index} className="p-4 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-md">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-foreground">{item.jobTitle}</p>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{format(item.date, "MMMM d, yyyy")}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-primary">{item.score}</span>
                  <span className="text-xs text-muted-foreground">/ 100</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-4 text-center">
        <p className="text-xs text-muted-foreground">
          Save your analyses to track progress over time
        </p>
      </div>
    </div>
  );
};