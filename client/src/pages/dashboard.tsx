import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/project-card";
import Mascot from "@/components/ui/mascot";
import Confetti from "@/components/ui/confetti";
import { Link } from "wouter";

export default function Dashboard() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: projects, isLoading: projectsLoading } = useQuery({
    queryKey: ["/api/projects"],
    enabled: !!user,
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    enabled: !!user,
  });

  if (isLoading || !user) return null;

  const recentProjects = projects?.slice(0, 3) || [];
  const hour = new Date().getHours();
  let greeting = 'Welcome back';
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 18) greeting = 'Good afternoon';
  else greeting = 'Good evening';

  return (
    <div className="space-y-8">
      <Confetti />
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-green-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
                {greeting}, {user.firstName || 'Developer'}! 🎉
              </h1>
              <p className="text-lg opacity-90">Ready to create something awesome today?</p>
              <div className="flex items-center space-x-6 mt-6">
                <div className="flex items-center space-x-2">
                  <i className="fas fa-fire text-accent"></i>
                  <span className="font-medium" data-testid="text-streak">{user.streakDays || 0}-day streak!</span>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="fas fa-star text-accent"></i>
                  <span className="font-medium" data-testid="text-xp">{user.xp || 0} XP</span>
                </div>
              </div>
            </div>
            <Mascot type="celebrate" />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
          <div className="w-full h-full rounded-full bg-white animate-pulse-slow"></div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center">
                <i className="fas fa-folder text-primary text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-gray-800" data-testid="stat-projects">
                {projects?.length || 0}
              </span>
            </div>
            <h3 className="font-semibold text-gray-800">Total Projects</h3>
            <p className="text-sm text-muted-gray">Active and deployed</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-secondary bg-opacity-10 rounded-xl flex items-center justify-center">
                <i className="fas fa-code text-secondary text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-gray-800" data-testid="stat-loc">
                {stats?.linesOfCode || '1.2k'}
              </span>
            </div>
            <h3 className="font-semibold text-gray-800">Lines of Code</h3>
            <p className="text-sm text-muted-gray">This month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-xl flex items-center justify-center">
                <i className="fas fa-robot text-accent text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-gray-800" data-testid="stat-ai">
                {stats?.aiAssists || '45'}
              </span>
            </div>
            <h3 className="font-semibold text-gray-800">AI Assists</h3>
            <p className="text-sm text-muted-gray">Last 7 days</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500 bg-opacity-10 rounded-xl flex items-center justify-center">
                <i className="fas fa-rocket text-green-500 text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-gray-800" data-testid="stat-deployed">
                {stats?.deployed || projects?.filter(p => p.status === 'deployed')?.length || 0}
              </span>
            </div>
            <h3 className="font-semibold text-gray-800">Deployed</h3>
            <p className="text-sm text-muted-gray">Live projects</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-gray-800">Recent Projects</CardTitle>
              <Link href="/projects">
                <Button variant="ghost" size="sm" className="text-primary hover:text-green-600" data-testid="button-view-all-projects">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {projectsLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : recentProjects.length > 0 ? (
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} variant="compact" />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <i className="fas fa-plus text-gray-400 text-2xl"></i>
                </div>
                <h3 className="font-semibold text-gray-700 mb-2">No projects yet</h3>
                <p className="text-sm text-muted-gray mb-4">Create your first project to get started</p>
                <Link href="/projects">
                  <Button data-testid="button-create-first-project">
                    <i className="fas fa-plus mr-2"></i>
                    Create Project
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Assistant */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-gray-800">AI Assistant</CardTitle>
              <Link href="/ai-chat">
                <Button variant="ghost" size="sm" className="text-secondary hover:text-purple-600" data-testid="button-chat-now">
                  Chat Now
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-secondary to-purple-600 rounded-lg text-white">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <i className="fas fa-lightbulb text-yellow-300"></i>
                </div>
                <span className="font-semibold">Daily Tip</span>
              </div>
              <p className="text-sm opacity-90">
                "Try using async/await instead of .then() for cleaner promise handling in JavaScript!"
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-robot text-white text-xs"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-800">Great job on your React component! 🎉</p>
                  <p className="text-xs text-muted-gray mt-1">2 hours ago</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link href="/ai-chat">
                <Button variant="outline" size="sm" className="w-full text-xs" data-testid="button-ai-challenge">
                  <i className="fas fa-dumbbell mr-1"></i>
                  Challenge Me
                </Button>
              </Link>
              <Link href="/ai-chat">
                <Button variant="outline" size="sm" className="w-full text-xs" data-testid="button-ai-surprise">
                  <i className="fas fa-magic mr-1"></i>
                  Surprise Me!
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
