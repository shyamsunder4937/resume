import { useCallback, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  accept: string;
  title: string;
  description: string;
  className?: string;
}

export const FileUploader = ({ 
  onFileSelect, 
  accept, 
  title, 
  description,
  className 
}: FileUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const removeFile = useCallback(() => {
    setSelectedFile(null);
  }, []);

  return (
    <div className={cn("w-full", className)}>
      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 group overflow-hidden",
            isDragging 
              ? "border-primary bg-gradient-secondary scale-105 shadow-card" 
              : "border-border hover:border-primary/50 hover:bg-gradient-secondary/50 hover:shadow-soft"
          )}
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
          
          <input
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          
          <div className="relative flex flex-col items-center space-y-6">
            <div className={cn(
              "p-6 rounded-full transition-all duration-300 group-hover:scale-110",
              isDragging 
                ? "bg-gradient-primary shadow-card" 
                : "bg-gradient-secondary group-hover:bg-gradient-primary"
            )}>
              <Upload className={cn(
                "w-10 h-10 transition-colors duration-300",
                isDragging 
                  ? "text-primary-foreground" 
                  : "text-accent-foreground group-hover:text-primary-foreground"
              )} />
            </div>
            
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                {title}
              </h3>
              <p className="text-base text-muted-foreground">
                {description}
              </p>
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <span className="px-3 py-1 bg-muted rounded-full">Drag & drop</span>
                <span>or</span>
                <span className="px-3 py-1 bg-muted rounded-full">Click to browse</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative border rounded-2xl p-6 bg-gradient-card shadow-card animate-scale-in overflow-hidden">
          {/* Success gradient overlay */}
          <div className="absolute inset-0 bg-gradient-success opacity-5" />
          
          <div className="relative flex items-center space-x-4">
            <div className="p-3 bg-gradient-success rounded-xl shadow-soft">
              <FileText className="w-6 h-6 text-success-foreground" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold text-foreground truncate">
                {selectedFile.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis
              </p>
            </div>
            
            <button
              onClick={removeFile}
              className="p-2 hover:bg-muted rounded-xl transition-all duration-200 hover:scale-110"
            >
              <X className="w-5 h-5 text-muted-foreground hover:text-destructive" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};