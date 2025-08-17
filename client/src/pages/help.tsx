import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Mascot from "@/components/ui/mascot";

export default function Help() {
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      id: 'getting-started',
      question: 'How do I create my first project?',
      answer: 'Click the "New Project" button on the Projects page, choose your programming language, give it a name and description, then start coding! Our AI assistant is always ready to help if you get stuck.',
    },
    {
      id: 'ai-assistant',
      question: 'How does the AI assistant work?',
      answer: 'Our AI assistant is powered by OpenRouter and can help you with debugging, code generation, explanations, and learning new concepts. Just ask questions in natural language and it will provide helpful responses.',
    },
    {
      id: 'collaboration',
      question: 'Can I collaborate with team members?',
      answer: 'Yes! You can invite team members to your projects, share code in real-time, and work together seamlessly. Go to the Team page to manage collaborators.',
    },
    {
      id: 'deployment',
      question: 'How do I deploy my projects?',
      answer: 'Visit the Deploy page and choose from platforms like Vercel, Netlify, or GitHub Pages. Select your project and platform, then click deploy. We handle the rest!',
    },
    {
      id: 'xp-system',
      question: 'How does the XP and leveling system work?',
      answer: 'You earn XP by coding, completing projects, maintaining streaks, and achieving milestones. As you level up, you unlock new features and badges. Keep coding to climb the leaderboard!',
    },
  ];

  const tutorials = [
    {
      title: 'Getting Started with CodeLeap',
      description: 'Learn the basics of our platform',
      duration: '5 min',
      icon: 'fas fa-play-circle',
      level: 'Beginner',
    },
    {
      title: 'Your First React Project',
      description: 'Build a complete React application',
      duration: '15 min',
      icon: 'fab fa-react',
      level: 'Beginner',
    },
    {
      title: 'Collaborating with Your Team',
      description: 'Master real-time collaboration features',
      duration: '8 min',
      icon: 'fas fa-users',
      level: 'Intermediate',
    },
    {
      title: 'AI-Powered Development',
      description: 'Leverage AI for faster coding',
      duration: '12 min',
      icon: 'fas fa-robot',
      level: 'Intermediate',
    },
    {
      title: 'Deploying to Production',
      description: 'Deploy your apps with one click',
      duration: '10 min',
      icon: 'fas fa-rocket',
      level: 'Advanced',
    },
  ];

  const quickLinks = [
    { title: 'Keyboard Shortcuts', icon: 'fas fa-keyboard', url: '#shortcuts' },
    { title: 'API Documentation', icon: 'fas fa-code', url: '#api' },
    { title: 'Community Forum', icon: 'fas fa-comments', url: '#community' },
    { title: 'Feature Requests', icon: 'fas fa-lightbulb', url: '#features' },
    { title: 'Bug Reports', icon: 'fas fa-bug', url: '#bugs' },
    { title: 'Contact Support', icon: 'fas fa-headset', url: '#support' },
  ];

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-6">
          <Mascot type="wave" className="mr-4" />
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-page-title">
              Help & Support
            </h1>
            <p className="text-muted-gray">We're here to help you succeed! 🚀</p>
          </div>
        </div>
        
        {/* Search */}
        <div className="max-w-md mx-auto">
          <div className="relative">
            <Input
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-help-search"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>
      </div>

      <Tabs defaultValue="faq" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="faq" data-testid="tab-faq">FAQ</TabsTrigger>
          <TabsTrigger value="tutorials" data-testid="tab-tutorials">Tutorials</TabsTrigger>
          <TabsTrigger value="shortcuts" data-testid="tab-shortcuts">Shortcuts</TabsTrigger>
          <TabsTrigger value="contact" data-testid="tab-contact">Contact</TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredFAQs.length > 0 ? (
                <Accordion type="single" collapsible className="space-y-2">
                  {filteredFAQs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id} className="border rounded-lg px-4">
                      <AccordionTrigger className="text-left hover:no-underline" data-testid={`faq-${faq.id}`}>
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-gray">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-search text-4xl text-gray-300 mb-4"></i>
                  <h3 className="font-semibold text-gray-700 mb-2">No results found</h3>
                  <p className="text-muted-gray">Try a different search term or browse our tutorials</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Card key={link.title} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4 text-center">
                  <i className={`${link.icon} text-2xl text-primary mb-2`}></i>
                  <h3 className="font-medium text-gray-800">{link.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tutorials Tab */}
        <TabsContent value="tutorials" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tutorials.map((tutorial, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                      <i className={`${tutorial.icon} text-primary text-xl`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800" data-testid={`tutorial-${index}`}>
                          {tutorial.title}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {tutorial.level}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-gray mb-3">{tutorial.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-gray flex items-center">
                          <i className="fas fa-clock mr-1"></i>
                          {tutorial.duration}
                        </span>
                        <Button size="sm" variant="ghost" className="text-primary hover:text-green-600">
                          Start Tutorial →
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Shortcuts Tab */}
        <TabsContent value="shortcuts" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Editor Shortcuts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Save file</span>
                  <Badge variant="outline" className="font-mono">Ctrl + S</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Run code</span>
                  <Badge variant="outline" className="font-mono">Ctrl + Enter</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Format code</span>
                  <Badge variant="outline" className="font-mono">Shift + Alt + F</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Toggle comment</span>
                  <Badge variant="outline" className="font-mono">Ctrl + /</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Find & replace</span>
                  <Badge variant="outline" className="font-mono">Ctrl + H</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Navigation Shortcuts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Go to projects</span>
                  <Badge variant="outline" className="font-mono">G + P</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Open AI chat</span>
                  <Badge variant="outline" className="font-mono">G + A</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Toggle terminal</span>
                  <Badge variant="outline" className="font-mono">Ctrl + `</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Command palette</span>
                  <Badge variant="outline" className="font-mono">Ctrl + Shift + P</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Quick deploy</span>
                  <Badge variant="outline" className="font-mono">Ctrl + D</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Contact Tab */}
        <TabsContent value="contact" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Get Help</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start" data-testid="button-community-forum">
                  <i className="fas fa-comments mr-2"></i>
                  Community Forum
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-discord">
                  <i className="fab fa-discord mr-2"></i>
                  Join our Discord
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-email-support">
                  <i className="fas fa-envelope mr-2"></i>
                  Email Support
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-schedule-call">
                  <i className="fas fa-calendar mr-2"></i>
                  Schedule a Call
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Send Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">What can we help you with?</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg" data-testid="select-feedback-type">
                    <option>General Question</option>
                    <option>Bug Report</option>
                    <option>Feature Request</option>
                    <option>Account Issue</option>
                    <option>Technical Support</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <textarea 
                    className="w-full p-3 border border-gray-300 rounded-lg min-h-[100px]" 
                    placeholder="Describe your issue or feedback..."
                    data-testid="textarea-feedback"
                  ></textarea>
                </div>
                <Button className="w-full bg-primary hover:bg-green-600" data-testid="button-send-feedback">
                  <i className="fas fa-paper-plane mr-2"></i>
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Services</span>
                  <Badge className="bg-green-100 text-green-800">
                    <i className="fas fa-check-circle mr-1"></i>
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Code Editor</span>
                  <Badge className="bg-green-100 text-green-800">
                    <i className="fas fa-check-circle mr-1"></i>
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">AI Assistant</span>
                  <Badge className="bg-green-100 text-green-800">
                    <i className="fas fa-check-circle mr-1"></i>
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Deployment Services</span>
                  <Badge className="bg-yellow-100 text-yellow-800">
                    <i className="fas fa-exclamation-triangle mr-1"></i>
                    Maintenance
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
