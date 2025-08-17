import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState('profile');

  const handleSave = () => {
    toast({
      title: "Settings Saved! ✨",
      description: "Your preferences have been updated successfully.",
    });
  };

  const settingsNavigation = [
    { id: 'profile', name: 'Profile', icon: 'fas fa-user' },
    { id: 'appearance', name: 'Appearance', icon: 'fas fa-palette' },
    { id: 'editor', name: 'Editor', icon: 'fas fa-code' },
    { id: 'notifications', name: 'Notifications', icon: 'fas fa-bell' },
    { id: 'privacy', name: 'Privacy', icon: 'fas fa-lock' },
    { id: 'account', name: 'Account', icon: 'fas fa-cog' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-page-title">Settings</h1>
        <p className="text-muted-gray">Customize your CodeLeap experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation */}
        <Card className="lg:col-span-1 h-fit">
          <CardContent className="p-4">
            <nav className="space-y-2">
              {settingsNavigation.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "ghost"}
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => setActiveSection(item.id)}
                  data-testid={`nav-${item.id}`}
                >
                  <i className={`${item.icon} mr-2`}></i>
                  {item.name}
                </Button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Profile Settings */}
          {activeSection === 'profile' && (
            <Card>
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={user?.profileImageUrl || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-green-600 text-white text-2xl">
                      {user?.firstName?.[0] || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" data-testid="button-change-avatar">
                      <i className="fas fa-camera mr-2"></i>
                      Change Avatar
                    </Button>
                    <p className="text-sm text-muted-gray">Recommended: Square image, at least 400x400px</p>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input 
                      defaultValue={user?.firstName || ''} 
                      placeholder="Your first name"
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input 
                      defaultValue={user?.lastName || ''} 
                      placeholder="Your last name"
                      data-testid="input-last-name"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input 
                    type="email" 
                    defaultValue={user?.email || ''} 
                    placeholder="your.email@example.com"
                    data-testid="input-email"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Bio</label>
                  <Textarea 
                    placeholder="Tell us about yourself..."
                    className="min-h-[100px]"
                    data-testid="textarea-bio"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Badge className="bg-primary text-white">
                      Level {user?.level || 1}
                    </Badge>
                    <Badge variant="outline">
                      {user?.xp || 0} XP
                    </Badge>
                    <Badge variant="outline">
                      {user?.streakDays || 0} day streak
                    </Badge>
                  </div>
                  <Button onClick={handleSave} data-testid="button-save-profile">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Appearance Settings */}
          {activeSection === 'appearance' && (
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-3 block">Theme</label>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="border-2 border-primary rounded-lg p-4 cursor-pointer">
                      <div className="w-full h-20 bg-gradient-to-br from-white to-gray-100 rounded mb-3"></div>
                      <p className="text-sm font-medium text-center">Light</p>
                    </div>
                    <div className="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-gray-300">
                      <div className="w-full h-20 bg-gradient-to-br from-gray-900 to-gray-800 rounded mb-3"></div>
                      <p className="text-sm font-medium text-center">Dark</p>
                    </div>
                    <div className="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-gray-300">
                      <div className="w-full h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded mb-3"></div>
                      <p className="text-sm font-medium text-center">Auto</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <label className="text-sm font-medium mb-3 block">Accent Color</label>
                  <div className="flex space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full border-2 border-white shadow-md cursor-pointer"></div>
                    <div className="w-8 h-8 bg-secondary rounded-full border-2 border-white shadow-md cursor-pointer"></div>
                    <div className="w-8 h-8 bg-accent rounded-full border-2 border-white shadow-md cursor-pointer"></div>
                    <div className="w-8 h-8 bg-red-500 rounded-full border-2 border-white shadow-md cursor-pointer"></div>
                    <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white shadow-md cursor-pointer"></div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Animations</p>
                      <p className="text-sm text-muted-gray">Enable smooth animations and transitions</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-animations" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Confetti Effects</p>
                      <p className="text-sm text-muted-gray">Show celebration effects on achievements</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-confetti" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Mascot Animations</p>
                      <p className="text-sm text-muted-gray">Enable friendly mascot interactions</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-mascot" />
                  </div>
                </div>

                <Button onClick={handleSave} data-testid="button-save-appearance">
                  Save Appearance Settings
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Editor Settings */}
          {activeSection === 'editor' && (
            <Card>
              <CardHeader>
                <CardTitle>Editor Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Font Family</label>
                    <Select defaultValue="fira-code">
                      <SelectTrigger data-testid="select-font-family">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fira-code">Fira Code</SelectItem>
                        <SelectItem value="jetbrains-mono">JetBrains Mono</SelectItem>
                        <SelectItem value="source-code-pro">Source Code Pro</SelectItem>
                        <SelectItem value="monaco">Monaco</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Font Size</label>
                    <Select defaultValue="14">
                      <SelectTrigger data-testid="select-font-size">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12">12px</SelectItem>
                        <SelectItem value="14">14px</SelectItem>
                        <SelectItem value="16">16px</SelectItem>
                        <SelectItem value="18">18px</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tab Size</label>
                    <Select defaultValue="2">
                      <SelectTrigger data-testid="select-tab-size">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2">2 spaces</SelectItem>
                        <SelectItem value="4">4 spaces</SelectItem>
                        <SelectItem value="8">8 spaces</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Line Height</label>
                    <Select defaultValue="1.5">
                      <SelectTrigger data-testid="select-line-height">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1.2">1.2</SelectItem>
                        <SelectItem value="1.5">1.5</SelectItem>
                        <SelectItem value="1.8">1.8</SelectItem>
                        <SelectItem value="2.0">2.0</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto Save</p>
                      <p className="text-sm text-muted-gray">Automatically save changes while typing</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-auto-save" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto Complete</p>
                      <p className="text-sm text-muted-gray">Show intelligent code suggestions</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-auto-complete" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">AI Hints</p>
                      <p className="text-sm text-muted-gray">Get AI-powered coding suggestions</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-ai-hints" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Live Linting</p>
                      <p className="text-sm text-muted-gray">Show errors and warnings in real-time</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-live-linting" />
                  </div>
                </div>

                <Button onClick={handleSave} data-testid="button-save-editor">
                  Save Editor Settings
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Notifications Settings */}
          {activeSection === 'notifications' && (
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Project Updates</p>
                      <p className="text-sm text-muted-gray">Get notified when team members make changes</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-project-updates" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">AI Assistance</p>
                      <p className="text-sm text-muted-gray">Notifications about AI suggestions and tips</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-ai-assistance" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Deployment Status</p>
                      <p className="text-sm text-muted-gray">Updates on deployment progress and completion</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-deployment-status" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Team Invitations</p>
                      <p className="text-sm text-muted-gray">When someone invites you to collaborate</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-team-invitations" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Achievement Celebrations</p>
                      <p className="text-sm text-muted-gray">Notifications for XP milestones and badges</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-achievements" />
                  </div>
                </div>

                <Separator />

                <div>
                  <label className="text-sm font-medium mb-3 block">Email Frequency</label>
                  <Select defaultValue="daily">
                    <SelectTrigger data-testid="select-email-frequency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instant">Instant</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Summary</SelectItem>
                      <SelectItem value="never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleSave} data-testid="button-save-notifications">
                  Save Notification Settings
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Privacy Settings */}
          {activeSection === 'privacy' && (
            <Card>
              <CardHeader>
                <CardTitle>Privacy & Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Public Profile</p>
                      <p className="text-sm text-muted-gray">Make your profile visible to other users</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-public-profile" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Show Online Status</p>
                      <p className="text-sm text-muted-gray">Let team members see when you're active</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-online-status" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Data Analytics</p>
                      <p className="text-sm text-muted-gray">Help improve CodeLeap with usage analytics</p>
                    </div>
                    <Switch defaultChecked data-testid="switch-analytics" />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <Button variant="outline" className="w-full" data-testid="button-download-data">
                    <i className="fas fa-download mr-2"></i>
                    Download My Data
                  </Button>
                  <Button variant="outline" className="w-full" data-testid="button-export-projects">
                    <i className="fas fa-file-export mr-2"></i>
                    Export Projects
                  </Button>
                </div>

                <Button onClick={handleSave} data-testid="button-save-privacy">
                  Save Privacy Settings
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Account Settings */}
          {activeSection === 'account' && (
            <Card>
              <CardHeader>
                <CardTitle>Account Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Change Password</h3>
                  <div className="space-y-3">
                    <Input type="password" placeholder="Current password" data-testid="input-current-password" />
                    <Input type="password" placeholder="New password" data-testid="input-new-password" />
                    <Input type="password" placeholder="Confirm new password" data-testid="input-confirm-password" />
                    <Button variant="outline" data-testid="button-change-password">
                      Update Password
                    </Button>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium mb-3">Connected Accounts</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <i className="fab fa-github text-xl"></i>
                        <div>
                          <p className="font-medium">GitHub</p>
                          <p className="text-sm text-muted-gray">Connected</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" data-testid="button-disconnect-github">
                        Disconnect
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h3 className="font-medium text-red-800 mb-2">Danger Zone</h3>
                    <p className="text-sm text-red-700 mb-4">
                      These actions are irreversible. Please be certain before proceeding.
                    </p>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full text-red-600 border-red-300 hover:bg-red-50" data-testid="button-delete-all-projects">
                        <i className="fas fa-trash mr-2"></i>
                        Delete All Projects
                      </Button>
                      <Button variant="outline" className="w-full text-red-600 border-red-300 hover:bg-red-50" data-testid="button-delete-account">
                        <i className="fas fa-user-times mr-2"></i>
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
