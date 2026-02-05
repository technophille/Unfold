import { Link } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Target, TrendingUp, Clock, RefreshCw } from "lucide-react";

// Load from localStorage
const getUserData = () => {
  const profile = JSON.parse(localStorage.getItem("userProfile") || "{}");
  const gap = JSON.parse(localStorage.getItem("gapAnalysis") || "{}");
  const intel = JSON.parse(localStorage.getItem("careerIntelligence") || "{}");

  const totalSkills = (profile.skills?.length || 0) + (gap.missing_skills?.length || 0);

  return {
    name: "User", // We don't collect name yet
    careerReadiness: intel.success_probability || 0,
    targetCareer: profile.career_goals || "Not set",
    currentPhase: "Foundation",
    phaseProgress: 0,
    skillsCompleted: profile.skills?.length || 0,
    skillsTotal: totalSkills > 0 ? totalSkills : 10,
    estimatedCompletion: "Unknown",
  };
};

const userData = getUserData();

const recentMilestones = [
  { title: "Account Created", date: "Just now" },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Welcome back, {userData.name}! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's your career progress at a glance
            </p>
          </div>
          <Button asChild>
            <Link to="/roadmap">
              View Full Roadmap
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Career Readiness Card */}
        <Card className="shadow-soft border-border/50">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h2 className="font-semibold">Career Readiness Score</h2>
                </div>
                <div className="flex items-end gap-2 mb-4">
                  <span className="text-4xl font-bold gradient-text">
                    {userData.careerReadiness}%
                  </span>
                  <span className="text-muted-foreground mb-1">ready for your target career</span>
                </div>
                <Progress value={userData.careerReadiness} className="h-3" />
              </div>
              <div className="flex flex-col gap-2 md:text-right">
                <div className="text-sm text-muted-foreground">Target Career</div>
                <div className="font-semibold text-lg">{userData.targetCareer}</div>
                <Badge variant="secondary" className="w-fit md:ml-auto">
                  <Clock className="w-3 h-3 mr-1" />
                  {userData.estimatedCompletion} to goal
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-soft border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Current Phase
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold">{userData.currentPhase}</div>
                  <div className="text-sm text-muted-foreground">
                    {userData.phaseProgress}% complete
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Skills Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="font-semibold text-2xl mb-1">
                {userData.skillsCompleted}/{userData.skillsTotal}
              </div>
              <Progress
                value={(userData.skillsCompleted / userData.skillsTotal) * 100}
                className="h-2"
              />
              <div className="text-sm text-muted-foreground mt-2">
                skills completed
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                <Link to="/profile">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate Roadmap
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                <Link to="/profile">
                  Update Profile
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="shadow-soft border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Recent Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMilestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50"
                >
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <div className="flex-1">
                    <div className="font-medium text-sm">{milestone.title}</div>
                    <div className="text-xs text-muted-foreground">{milestone.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
