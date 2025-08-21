import { Check, Upload, BarChart } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: number;
  className?: string;
}

export const StepIndicator = ({ currentStep, className }: StepIndicatorProps) => {
  const steps = [
    {
      number: 1,
      title: "Upload Documents",
      description: "Resume & Job Description",
      icon: Upload,
    },
    {
      number: 2,
      title: "View Results",
      description: "ATS Score & Recommendations",
      icon: BarChart,
    },
  ];

  return (
    <div className={cn("flex items-center justify-center space-x-8", className)}>
      {steps.map((step, index) => {
        const isActive = currentStep === step.number;
        const isCompleted = currentStep > step.number;
        const Icon = step.icon;

        return (
          <div key={step.number} className="flex items-center space-x-4">
            <div className="flex flex-col items-center space-y-2">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  isCompleted
                    ? "bg-success border-success text-success-foreground"
                    : isActive
                    ? "bg-primary border-primary text-primary-foreground"
                    : "bg-muted border-border text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <Icon className="w-6 h-6" />
                )}
              </div>
              
              <div className="text-center">
                <p className={cn(
                  "text-sm font-medium",
                  isActive ? "text-primary" : isCompleted ? "text-success" : "text-muted-foreground"
                )}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>

            {index < steps.length - 1 && (
              <div className={cn(
                "h-px w-16 transition-colors duration-300",
                isCompleted ? "bg-success" : "bg-border"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
};