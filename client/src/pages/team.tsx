import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { Project, TeamMember, User } from "@shared/schema";

export default function Team() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
    enabled: !!user,
  });

  const { data: teamMembers, isLoading } = useQuery({
    queryKey: ["/api/projects", selectedProject, "team"],
    enabled: !!selectedProject,
  });

  const inviteMutation = useMutation({
    mutationFn: async ({ email, role }: { email: string; role: string }) => {
      // In real implementation, this would send an invitation
      toast({
        title: "Invitation Sent! 📧",
        description: `Invitation sent to ${email}`,
      });
    },
    onSuccess: () => {
      setIsInviteDialogOpen(false);
      setInviteEmail('');
      setInviteRole('member');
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
        title: "Failed to Send Invitation",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleInvite = () => {
    if (!inviteEmail || !selectedProject) return;
    inviteMutation.mutate({ email: inviteEmail, role: inviteRole });
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner': return 'bg-green-100 text-green-800';
      case 'admin': return 'bg-blue-100 text-blue-800';
      default: return 'bg-purple-100 text-purple-800';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const mockTeamMembers = [
    {
      id: '1',
      role: 'owner',
      user: {
        id: '1',
        firstName: 'Alex',
        lastName: 'Chen',
        email: 'alex@example.com',
        profileImageUrl: null,
      },
      status: 'online'
    },
    {
      id: '2',
      role: 'admin',
      user: {
        id: '2',
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah@example.com',
        profileImageUrl: null,
      },
      status: 'away'
    },
    {
      id: '3',
      role: 'member',
      user: {
        id: '3',
        firstName: 'Mike',
        lastName: 'Rodriguez',
        email: 'mike@example.com',
        profileImageUrl: null,
      },
      status: 'online'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-page-title">
            Team Collaboration
          </h1>
          <p className="text-muted-gray">Manage your team members and collaborative projects</p>
        </div>
        <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-green-600" data-testid="button-invite-member">
              <i className="fas fa-user-plus mr-2"></i>
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Project</label>
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger data-testid="select-invite-project">
                    <SelectValue placeholder="Select a project" />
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
                <label className="text-sm font-medium mb-2 block">Email Address</label>
                <Input
                  type="email"
                  placeholder="teammate@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  data-testid="input-invite-email"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Role</label>
                <Select value={inviteRole} onValueChange={setInviteRole}>
                  <SelectTrigger data-testid="select-invite-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="member">Member</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsInviteDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleInvite}
                  disabled={!inviteEmail || !selectedProject || inviteMutation.isPending}
                  data-testid="button-send-invite"
                >
                  {inviteMutation.isPending ? "Sending..." : "Send Invitation"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Project Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Project</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="w-full" data-testid="select-project">
              <SelectValue placeholder="Choose a project to manage team members" />
            </SelectTrigger>
            <SelectContent>
              {projects?.map((project: Project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedProject && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Team Members */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="flex items-center space-x-4 p-4 border border-gray-100 rounded-xl">
                          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                            <div className="h-3 bg-gray-200 rounded w-24"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockTeamMembers.map((member) => (
                      <div 
                        key={member.id} 
                        className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow"
                        data-testid={`team-member-${member.id}`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={member.user.profileImageUrl || undefined} />
                              <AvatarFallback className="bg-gradient-to-br from-primary to-green-600 text-white">
                                {member.user.firstName[0]}{member.user.lastName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusDot(member.status)} rounded-full border-2 border-white`}></div>
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800" data-testid={`member-name-${member.id}`}>
                              {member.user.firstName} {member.user.lastName}
                            </h3>
                            <p className="text-sm text-muted-gray" data-testid={`member-email-${member.id}`}>
                              {member.user.email}
                            </p>
                            <p className="text-xs text-muted-gray capitalize" data-testid={`member-status-${member.id}`}>
                              {member.status === 'online' ? 'Active now' : `${member.status}`}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getRoleColor(member.role)}>
                            {member.role}
                          </Badge>
                          <Button variant="ghost" size="sm" data-testid={`button-member-menu-${member.id}`}>
                            <i className="fas fa-ellipsis-h"></i>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Team Activity & Settings */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm text-gray-800" data-testid="activity-message-1">
                        Sarah pushed changes to main branch
                      </p>
                      <p className="text-xs text-muted-gray" data-testid="activity-time-1">
                        2 minutes ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm text-gray-800" data-testid="activity-message-2">
                        Mike created new design mockup
                      </p>
                      <p className="text-xs text-muted-gray" data-testid="activity-time-2">
                        1 hour ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm text-gray-800" data-testid="activity-message-3">
                        Alex started code review
                      </p>
                      <p className="text-xs text-muted-gray" data-testid="activity-time-3">
                        3 hours ago
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Team Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Team Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">Real-time editing</p>
                    <p className="text-sm text-muted-gray">Allow team members to edit files simultaneously</p>
                  </div>
                  <Switch defaultChecked data-testid="switch-realtime-editing" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">Auto-sync changes</p>
                    <p className="text-sm text-muted-gray">Automatically sync changes across team</p>
                  </div>
                  <Switch defaultChecked data-testid="switch-auto-sync" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">Voice chat</p>
                    <p className="text-sm text-muted-gray">Enable voice communication</p>
                  </div>
                  <Switch data-testid="switch-voice-chat" />
                </div>
              </CardContent>
            </Card>

            {/* Collaboration Tools */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" data-testid="button-manage-permissions">
                  <i className="fas fa-shield-alt mr-2"></i>
                  Manage Permissions
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-team-preferences">
                  <i className="fas fa-cog mr-2"></i>
                  Team Preferences
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-notification-settings">
                  <i className="fas fa-bell mr-2"></i>
                  Notification Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {!selectedProject && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
            <i className="fas fa-users text-gray-400 text-3xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a Project</h3>
          <p className="text-muted-gray">Choose a project above to manage its team members</p>
        </div>
      )}
    </div>
  );
}
