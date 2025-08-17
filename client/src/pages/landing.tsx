import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Mascot from "@/components/ui/mascot";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-gray via-white to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-green-600 rounded-2xl flex items-center justify-center mr-4">
              <i className="fas fa-code text-white text-3xl"></i>
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold text-gray-800">CodeLeap</h1>
              <p className="text-muted-gray text-lg">Learn • Code • Build</p>
            </div>
            <Mascot className="ml-6" />
          </div>
          
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Your Next-Gen Coding Platform
          </h2>
          <p className="text-xl text-muted-gray mb-8 max-w-2xl mx-auto">
            Build amazing projects with AI assistance, collaborate with your team, 
            and deploy with one click. Make coding as fun as learning a new language!
          </p>
          
          <Button 
            data-testid="button-login"
            onClick={() => window.location.href = '/api/login'}
            className="bg-primary hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <i className="fas fa-rocket mr-2"></i>
            Get Started
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-robot text-primary text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">AI Assistant</h3>
              <p className="text-sm text-muted-gray">Get instant help with coding, debugging, and learning new concepts</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-secondary bg-opacity-10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-code text-secondary text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Live Editor</h3>
              <p className="text-sm text-muted-gray">Code with syntax highlighting, auto-completion, and instant preview</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-accent bg-opacity-10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-rocket text-accent text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">One-Click Deploy</h3>
              <p className="text-sm text-muted-gray">Deploy to Vercel, Netlify, or GitHub Pages with a single click</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-green-500 bg-opacity-10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-users text-green-500 text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Team Collaboration</h3>
              <p className="text-sm text-muted-gray">Work together with real-time editing and project sharing</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-purple-500 bg-opacity-10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-database text-purple-500 text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Database Management</h3>
              <p className="text-sm text-muted-gray">Manage your data with built-in Supabase integration</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-pink-500 bg-opacity-10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-trophy text-pink-500 text-2xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Gamified Learning</h3>
              <p className="text-sm text-muted-gray">Earn XP, maintain streaks, and unlock achievements</p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary to-green-600 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to start coding?</h3>
          <p className="text-lg opacity-90 mb-6">Join thousands of developers building amazing projects</p>
          <Button 
            data-testid="button-login-cta"
            onClick={() => window.location.href = '/api/login'}
            className="bg-white text-primary hover:bg-gray-50 px-8 py-3 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Start Building Now
          </Button>
        </div>
      </div>
    </div>
  );
}
