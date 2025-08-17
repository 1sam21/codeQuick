import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Mascot from "@/components/ui/mascot";

const navigation = [
  { name: 'Dashboard', href: '/', icon: 'fas fa-home' },
  { name: 'Projects', href: '/projects', icon: 'fas fa-folder' },
  { name: 'Code Editor', href: '/editor', icon: 'fas fa-code' },
  { name: 'AI Assistant', href: '/ai-chat', icon: 'fas fa-robot', badge: 'AI' },
  { name: 'Database', href: '/database', icon: 'fas fa-database' },
  { name: 'Deploy', href: '/deploy', icon: 'fas fa-rocket' },
  { name: 'Team', href: '/team', icon: 'fas fa-users' },
  { name: 'Settings', href: '/settings', icon: 'fas fa-cog' },
  { name: 'Help', href: '/help', icon: 'fas fa-question-circle' },
];

export default function Sidebar() {
  const [location] = useLocation();
  const { user } = useAuth();

  const currentXP = user?.xp || 0;
  const level = user?.level || 1;
  const nextLevelXP = level * 1000; // Simple XP calculation
  const progress = (currentXP / nextLevelXP) * 100;

  return (
    <nav className="w-64 bg-white shadow-xl border-r border-gray-100 flex flex-col">
      {/* Logo & Mascot */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-green-600 rounded-xl flex items-center justify-center">
            <i className="fas fa-code text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">CodeLeap</h1>
            <p className="text-xs text-muted-gray">Learn • Code • Build</p>
          </div>
          <Mascot className="ml-auto" />
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href || 
            (item.href !== '/' && location.startsWith(item.href));
          
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-white hover:bg-green-600' 
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-800'
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                <i className={`${item.icon} w-5`}></i>
                <span className="font-medium">{item.name}</span>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ml-auto ${
                    isActive 
                      ? 'bg-white bg-opacity-20 text-white' 
                      : 'bg-accent text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Button>
            </Link>
          );
        })}
      </div>

      {/* User Progress */}
      <div className="p-4 border-t border-gray-100">
        <div className="bg-gradient-to-r from-primary to-green-600 rounded-xl p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Level {level} Progress</span>
            <span className="text-sm" data-testid="text-xp-count">{currentXP} XP</span>
          </div>
          <Progress value={progress} className="h-2 bg-white bg-opacity-20">
            <div 
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </Progress>
          <p className="text-xs mt-2 opacity-90" data-testid="text-streak">
            {user?.streakDays || 0} day streak! 🔥
          </p>
        </div>
      </div>
    </nav>
  );
}
