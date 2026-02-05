import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";

const steps = [
  { id: 1, title: "Interests" },
  { id: 2, title: "Skills" },
  { id: 3, title: "Education" },
  { id: 4, title: "Goals" },
  { id: 5, title: "Availability" },
];

const interestOptions = [
  "Technology", "Design", "Business", "Healthcare", "Education",
  "Finance", "Marketing", "Engineering", "Science", "Arts",
  "Data Analysis", "Product Management", "Consulting", "Research",
];

const skillOptions = [
  "JavaScript", "Python", "React", "Node.js", "SQL", "Data Analysis",
  "UI/UX Design", "Project Management", "Communication", "Leadership",
  "Problem Solving", "Machine Learning", "Cloud Computing", "Agile",
];

const educationLevels = [
  { value: "high-school", label: "High School" },
  { value: "associate", label: "Associate's Degree" },
  { value: "bachelor", label: "Bachelor's Degree" },
  { value: "master", label: "Master's Degree" },
  { value: "phd", label: "PhD" },
  { value: "bootcamp", label: "Bootcamp / Certification" },
];

const goalOptions = [
  "Switch careers completely",
  "Advance in current field",
  "Learn new skills",
  "Get promoted",
  "Start my own business",
  "Work remotely",
  "Increase income",
  "Better work-life balance",
];

export default function Profile() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    interests: [] as string[],
    skills: [] as string[],
    educationLevel: "",
    currentRole: "",
    yearsExperience: "",
    goals: [] as string[],
    hoursPerWeek: "",
    targetCareer: "",
  });

  const toggleArrayItem = (array: string[], item: string) => {
    return array.includes(item)
      ? array.filter((i) => i !== item)
      : [...array, item];
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const { toast } = useToast();

  const handleSubmit = async () => {
    setIsGenerating(true);
    try {
      // 1. Create Profile
      const profileData = {
        interests: formData.interests,
        skills: formData.skills,
        education_level: formData.educationLevel,
        career_goals: formData.targetCareer, // Use target career as goal
        time_availability: formData.hoursPerWeek
      };

      const profileRes = await api.createProfile(profileData);
      console.log("Profile Created:", profileRes);

      // 2. Get Recommendations (optional, but good for context)
      const recommendationsRes = await api.getRecommendations({
        interests: formData.interests,
        skills: formData.skills,
        education_level: formData.educationLevel,
        career_goals: formData.targetCareer,
        time_availability: formData.hoursPerWeek
      });

      // 3. Get Gap Analysis
      const gapRes = await api.getGapAnalysis({
        target_career: formData.targetCareer,
        current_skills: formData.skills
      });

      // 4. Get Roadmap
      const roadmapRes = await api.getRoadmap(formData.targetCareer);

      // 5. Get Intelligence (Experimental)
      let intelligenceRes = {};
      try {
        intelligenceRes = await api.getCareerIntelligence({
          interests: formData.interests,
          skills: formData.skills
        });
      } catch (e) {
        console.warn("Intelligence API failed", e);
      }

      // Store in localStorage for other pages to access (Persist across reloads)
      localStorage.setItem("userProfile", JSON.stringify(profileData));
      localStorage.setItem("recommendations", JSON.stringify(recommendationsRes));
      localStorage.setItem("gapAnalysis", JSON.stringify(gapRes));
      localStorage.setItem("roadmap", JSON.stringify(roadmapRes));
      localStorage.setItem("careerIntelligence", JSON.stringify(intelligenceRes));

      toast({
        title: "Roadmap Generated!",
        description: `Your custom path to becoming a ${formData.targetCareer} is ready.`,
      });

      navigate("/roadmap");
    } catch (error) {
      console.error("API Error:", error);
      toast({
        title: "Error",
        description: "Failed to generate roadmap. Please ensure the backend is running.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.interests.length >= 2;
      case 2:
        return formData.skills.length >= 3;
      case 3:
        return formData.educationLevel !== "";
      case 4:
        return formData.goals.length >= 1 && formData.targetCareer !== "";
      case 5:
        return formData.hoursPerWeek !== "";
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">What are you interested in?</h2>
              <p className="text-muted-foreground">
                Select at least 2 areas that excite you the most.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((interest) => (
                <Badge
                  key={interest}
                  variant={formData.interests.includes(interest) ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer text-sm py-2 px-4 transition-all",
                    formData.interests.includes(interest)
                      ? "gradient-bg border-0"
                      : "hover:border-primary"
                  )}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      interests: toggleArrayItem(formData.interests, interest),
                    })
                  }
                >
                  {interest}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {formData.interests.length} selected
            </p>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">What skills do you have?</h2>
              <p className="text-muted-foreground">
                Select at least 3 skills you currently possess.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => (
                <Badge
                  key={skill}
                  variant={formData.skills.includes(skill) ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer text-sm py-2 px-4 transition-all",
                    formData.skills.includes(skill)
                      ? "gradient-bg border-0"
                      : "hover:border-primary"
                  )}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      skills: toggleArrayItem(formData.skills, skill),
                    })
                  }
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {formData.skills.length} selected
            </p>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">Tell us about your background</h2>
              <p className="text-muted-foreground">
                Help us understand your current situation.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Highest Education Level</Label>
                <Select
                  value={formData.educationLevel}
                  onValueChange={(value) =>
                    setFormData({ ...formData, educationLevel: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    {educationLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Current Role (if any)</Label>
                <Input
                  placeholder="e.g., Marketing Associate"
                  value={formData.currentRole}
                  onChange={(e) =>
                    setFormData({ ...formData, currentRole: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Years of Experience</Label>
                <Select
                  value={formData.yearsExperience}
                  onValueChange={(value) =>
                    setFormData({ ...formData, yearsExperience: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No experience</SelectItem>
                    <SelectItem value="1-2">1-2 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5-10">5-10 years</SelectItem>
                    <SelectItem value="10+">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">What are your career goals?</h2>
              <p className="text-muted-foreground">
                Select your goals and specify your target career.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {goalOptions.map((goal) => (
                <Badge
                  key={goal}
                  variant={formData.goals.includes(goal) ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer text-sm py-2 px-4 transition-all",
                    formData.goals.includes(goal)
                      ? "gradient-bg border-0"
                      : "hover:border-primary"
                  )}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      goals: toggleArrayItem(formData.goals, goal),
                    })
                  }
                >
                  {goal}
                </Badge>
              ))}
            </div>
            <div className="space-y-2 pt-4">
              <Label>Target Career / Role</Label>
              <Input
                placeholder="e.g., Full Stack Developer, Product Manager"
                value={formData.targetCareer}
                onChange={(e) =>
                  setFormData({ ...formData, targetCareer: e.target.value })
                }
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">How much time can you dedicate?</h2>
              <p className="text-muted-foreground">
                This helps us create a realistic roadmap for you.
              </p>
            </div>
            <div className="space-y-2">
              <Label>Hours per week for learning & skill building</Label>
              <Select
                value={formData.hoursPerWeek}
                onValueChange={(value) =>
                  setFormData({ ...formData, hoursPerWeek: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-5">1-5 hours</SelectItem>
                  <SelectItem value="5-10">5-10 hours</SelectItem>
                  <SelectItem value="10-20">10-20 hours</SelectItem>
                  <SelectItem value="20+">20+ hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (isGenerating) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mb-6 animate-pulse-soft">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Generating Your Career Roadmap</h2>
          <p className="text-muted-foreground mb-4">
            Our AI is analyzing your profile and creating a personalized path...
          </p>
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-soft border-border/50">
          <CardHeader>
            <CardTitle>Build Your Career Profile</CardTitle>
            {/* Progress */}
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={cn(
                      "flex items-center gap-2 text-sm",
                      step.id === currentStep
                        ? "text-primary font-medium"
                        : step.id < currentStep
                          ? "text-success"
                          : "text-muted-foreground"
                    )}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border-2 transition-all",
                        step.id === currentStep
                          ? "border-primary bg-primary text-primary-foreground"
                          : step.id < currentStep
                            ? "border-success bg-success text-success-foreground"
                            : "border-border"
                      )}
                    >
                      {step.id < currentStep ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        step.id
                      )}
                    </div>
                    <span className="hidden md:inline">{step.title}</span>
                  </div>
                ))}
              </div>
              <Progress
                value={(currentStep / steps.length) * 100}
                className="h-2"
              />
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            {renderStep()}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button onClick={handleNext} disabled={!isStepValid()}>
                {currentStep === steps.length ? (
                  <>
                    Generate Roadmap
                    <Sparkles className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
