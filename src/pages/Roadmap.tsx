import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Check,
  Circle,
  Clock,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Target,
  Briefcase,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Load from localStorage or use default
const getInitialRoadmap = () => {
  const saved = localStorage.getItem("roadmap");
  if (saved) {
    // Transform API response to UI format if needed, or assume backend matches UI
    // The backend returns an array of phases. The UI expects { phases: [...] }
    const parsed = JSON.parse(saved);

    // Map backend phases to UI shape if they differ
    // Backend: [{ phase: "...", objectives: "...", skills_to_learn: [], ... }]
    // UI Expects: { phases: [{ id, title, timeframe, icon, status, steps: [...] }] }

    return {
      targetCareer: JSON.parse(localStorage.getItem("userProfile") || "{}").career_goals || "Goal",
      estimatedTotal: "6-12 months", // Backend doesn't send total time yet
      overallProgress: 0,
      phases: parsed.map((p: any, index: number) => ({
        id: index + 1,
        title: p.phase.split("(")[0].trim(), // "1. Foundation" -> "1. Foundation"
        timeframe: p.phase.match(/\((.*?)\)/)?.[1] || "Flexible",
        icon: [BookOpen, Target, Briefcase, Rocket][index] || Circle,
        status: index === 0 ? "in_progress" : "pending",
        progress: 0,
        steps: p.skills_to_learn.map((skill: string, idx: number) => ({
          id: idx + 1,
          title: `Learn ${skill}`,
          description: `Master the fundamentals of ${skill}.`,
          skills: [skill],
          estimatedTime: "2-4 weeks",
          status: "pending"
        }))
      }))
    };
  }
  return {
    targetCareer: "Full Stack Developer (Example)",
    estimatedTotal: "18-24 months",
    overallProgress: 0,
    phases: [] // Empty default or keep mock? Let's keep empty to encourage generation
  };
};

const roadmapData = getInitialRoadmap();

export default function Roadmap() {
  const [expandedPhases, setExpandedPhases] = useState<number[]>([1, 2]);

  const togglePhase = (phaseId: number) => {
    setExpandedPhases((prev) =>
      prev.includes(phaseId)
        ? prev.filter((id) => id !== phaseId)
        : [...prev, phaseId]
    );
  };

  const getStatusStyles = (status: "completed" | "in_progress" | "pending") => {
    switch (status) {
      case "completed":
        return "bg-success text-success-foreground";
      case "in_progress":
        return "gradient-bg text-primary-foreground";
      case "pending":
        return "bg-secondary text-muted-foreground";
    }
  };

  const getStatusIcon = (status: "completed" | "in_progress" | "pending") => {
    switch (status) {
      case "completed":
        return <Check className="w-4 h-4" />;
      case "in_progress":
        return <Circle className="w-3 h-3 fill-current" />;
      case "pending":
        return <Circle className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Your Career Roadmap</h1>
            <p className="text-muted-foreground mt-1">
              Target: <span className="text-foreground font-medium">{roadmapData.targetCareer}</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              {roadmapData.estimatedTotal}
            </Badge>
          </div>
        </div>

        {/* Overall Progress */}
        <Card className="shadow-soft border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">Overall Progress</span>
              <span className="text-2xl font-bold gradient-text">
                {roadmapData.overallProgress}%
              </span>
            </div>
            <Progress value={roadmapData.overallProgress} className="h-3" />
          </CardContent>
        </Card>

        {/* Timeline */}
        <div className="relative space-y-6">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          {roadmapData.phases.map((phase) => (
            <Card
              key={phase.id}
              className={cn(
                "shadow-soft border-border/50 relative overflow-hidden transition-all",
                phase.status === "in_progress" && "border-primary/30"
              )}
            >
              {/* Phase indicator dot */}
              <div
                className={cn(
                  "absolute left-4 top-6 w-8 h-8 rounded-full flex items-center justify-center hidden md:flex z-10",
                  getStatusStyles(phase.status)
                )}
              >
                <phase.icon className="w-4 h-4" />
              </div>

              <CardHeader
                className="cursor-pointer hover:bg-secondary/30 transition-colors md:pl-16"
                onClick={() => togglePhase(phase.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center md:hidden",
                        getStatusStyles(phase.status)
                      )}
                    >
                      <phase.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {phase.title}
                        {phase.status === "in_progress" && (
                          <Badge className="gradient-bg text-xs">In Progress</Badge>
                        )}
                        {phase.status === "completed" && (
                          <Badge variant="secondary" className="bg-success/10 text-success text-xs">
                            Completed
                          </Badge>
                        )}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {phase.timeframe} • {phase.steps.length} steps
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-2">
                      <Progress value={phase.progress} className="w-24 h-2" />
                      <span className="text-sm text-muted-foreground">
                        {phase.progress}%
                      </span>
                    </div>
                    <Button variant="ghost" size="icon">
                      {expandedPhases.includes(phase.id) ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {expandedPhases.includes(phase.id) && (
                <CardContent className="pt-0 md:pl-16">
                  <div className="space-y-4">
                    {phase.steps.map((step, stepIndex) => (
                      <div
                        key={step.id}
                        className={cn(
                          "relative p-4 rounded-lg border transition-all",
                          step.status === "completed"
                            ? "bg-success/5 border-success/20"
                            : step.status === "in_progress"
                              ? "bg-primary/5 border-primary/20"
                              : "bg-secondary/30 border-border/50"
                        )}
                      >
                        <div className="flex gap-4">
                          <div
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                              getStatusStyles(step.status)
                            )}
                          >
                            {getStatusIcon(step.status)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-medium">{step.title}</h4>
                              <Badge variant="outline" className="shrink-0 text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                {step.estimatedTime}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                              {step.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5 mt-3">
                              {step.skills.map((skill) => (
                                <Badge
                                  key={skill}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
