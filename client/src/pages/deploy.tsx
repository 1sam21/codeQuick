import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Confetti from "@/components/ui/confetti";
import type { Deployment, Project } from "@shared/schema";

export default function Deploy() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [isDeployDialogOpen, setIsDeployDialogOpen] = useState(false);

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
    enabled: !!user,
  });

  const { data: deployments, isLoading } = useQuery({
    queryKey: ["/api/deployments"],
    enabled: !!user,
  });

  const deployMutation = useMutation({
    mutationFn: async ({ projectId, platform }: { projectId: string; platform: string }) => {
      const response = await apiRequest("POST", `/api/projects/${projectId}/deploy`, { platform });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deployments"] });
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      toast({
        title: "🎉 Deployment Started!",
        description: "Your project is being deployed. This may take a few minutes.",
      });
      setIsDeployDialogOpen(false);
      setSelectedProject('');
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Deployment Failed",
        description: "Failed to start deployment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDeploy = (platform: string) => {
    if (!selectedProject) return;
    deployMutation.mutate({ projectId: selectedProject, platform });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'building': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return 'fas fa-check-circle text-green-600';
      case 'building': return 'fas fa-spinner fa-spin text-yellow-600';
      case 'failed': return 'fas fa-times-circle text-red-600';
      default: return 'fas fa-clock text-gray-600';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <Confetti active={showConfetti} />
      
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-page-title">
          Deploy Your Projects
        </h1>
        <p className="text-muted-gray">One-click deployment to popular hosting platforms</p>
      </div>

      {/* Deployment Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-gray-900 rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="fas fa-triangle text-white text-2xl"></i>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Vercel</h3>
            <p className="text-sm text-muted-gray mb-4">Frontend & Full-Stack</p>
            <p className="text-xs text-muted-gray mb-4">
              Deploy React, Next.js, and static sites with automatic CI/CD
            </p>
            <Dialog open={isDeployDialogOpen} onOpenChange={setIsDeployDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="w-full bg-black text-white hover:bg-gray-800"
                  data-testid="button-deploy-vercel"
                >
                  Deploy to Vercel
                </Button>
              </DialogTrigger>
            </Dialog>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-teal-600 rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="fas fa-globe text-white text-2xl"></i>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Netlify</h3>
            <p className="text-sm text-muted-gray mb-4">Static & Jamstack</p>
            <p className="text-xs text-muted-gray mb-4">
              Perfect for static sites with forms, functions, and CDN
            </p>
            <Dialog open={isDeployDialogOpen} onOpenChange={setIsDeployDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="w-full bg-teal-600 text-white hover:bg-teal-700"
                  data-testid="button-deploy-netlify"
                >
                  Deploy to Netlify
                </Button>
              </DialogTrigger>
            </Dialog>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="fab fa-github text-white text-2xl"></i>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">GitHub Pages</h3>
            <p className="text-sm text-muted-gray mb-4">Free & Simple</p>
            <p className="text-xs text-muted-gray mb-4">
              Deploy directly from your GitHub repository
            </p>
            <Dialog open={isDeployDialogOpen} onOpenChange={setIsDeployDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="w-full bg-gray-800 text-white hover:bg-gray-900"
                  data-testid="button-deploy-github"
                >
                  Deploy to GitHub
                </Button>
              </DialogTrigger>
            </Dialog>
          </CardContent>
        </Card>
      </div>

      {/* Deploy Dialog */}
      <Dialog open={isDeployDialogOpen} onOpenChange={setIsDeployDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deploy Project</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Project</label>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger data-testid="select-deploy-project">
                  <SelectValue placeholder="Choose a project to deploy" />
                </SelectTrigger>
                <SelectContent>
                  {projects?.map((project: Project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Platform</label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleDeploy('vercel')}
                  disabled={!selectedProject || deployMutation.isPending}
                  data-testid="button-confirm-deploy-vercel"
                >
                  Vercel
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleDeploy('netlify')}
                  disabled={!selectedProject || deployMutation.isPending}
                  data-testid="button-confirm-deploy-netlify"
                >
                  Netlify
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleDeploy('github')}
                  disabled={!selectedProject || deployMutation.isPending}
                  data-testid="button-confirm-deploy-github"
                >
                  GitHub
                </Button>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline" 
                onClick={() => setIsDeployDialogOpen(false)}
                disabled={deployMutation.isPending}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Recent Deployments */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Deployments</CardTitle>
            <Button variant="ghost" size="sm" data-testid="button-view-all-deployments">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                      <div>
                        <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-24"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : deployments && deployments.length > 0 ? (
            <div className="space-y-4">
              {deployments.map((deployment: Deployment) => (
                <div 
                  key={deployment.id} 
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow"
                  data-testid={`deployment-${deployment.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                      <i className={getStatusIcon(deployment.status)}></i>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800" data-testid={`deployment-name-${deployment.id}`}>
                        {deployment.projectId} {/* This would be project name in real implementation */}
                      </h3>
                      <p className="text-sm text-muted-gray" data-testid={`deployment-url-${deployment.id}`}>
                        {deployment.url || `Deploying to ${deployment.platform}...`}
                      </p>
                      <p className="text-xs text-muted-gray" data-testid={`deployment-time-${deployment.id}`}>
                        {new Date(deployment.createdAt!).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(deployment.status)}>
                      {deployment.status}
                    </Badge>
                    <div className="flex space-x-2">
                      {deployment.url && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => window.open(deployment.url, '_blank')}
                          data-testid={`button-open-deployment-${deployment.id}`}
                        >
                          <i className="fas fa-external-link-alt"></i>
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" data-testid={`button-deployment-menu-${deployment.id}`}>
                        <i className="fas fa-ellipsis-h"></i>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-rocket text-gray-400 text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-700 mb-2">No deployments yet</h3>
              <p className="text-muted-gray mb-4">Deploy your first project to get started</p>
              <Button onClick={() => setIsDeployDialogOpen(true)} data-testid="button-deploy-first-project">
                <i className="fas fa-rocket mr-2"></i>
                Deploy Your First Project
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
