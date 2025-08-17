import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

const pageNames: Record<string, string> = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/editor': 'Code Editor',
  '/ai-chat': 'AI Assistant',
  '/database': 'Database',
  '/deploy': 'Deploy',
  '/team': 'Team',
  '/settings': 'Settings',
  '/help': 'Help',
};

export default function TopBar() {
  const { user } = useAuth();
  const [location] = useLocation();

  const currentPageName = pageNames[location] || 'Dashboard';

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2">
        <nav className="flex items-center space-x-2 text-sm text-muted-gray">
          <span>Home</span>
          <i className="fas fa-chevron-right text-xs"></i>
          <span className="text-gray-800 font-medium" data-testid="text-current-page">
            {currentPageName}
          </span>
        </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        {/* AI Token Counter */}
        <Badge variant="secondary" className="bg-secondary bg-opacity-10 text-secondary hover:bg-secondary hover:bg-opacity-20">
          <i className="fas fa-brain mr-2"></i>
          <span className="font-medium" data-testid="text-token-count">
            {user?.tokensUsed || 1250} tokens
          </span>
        </Badge>

        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative" data-testid="button-notifications">
          <i className="fas fa-bell"></i>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
        </Button>

        {/* Profile */}
        <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
          <Avatar className="w-8 h-8">
            <AvatarImage src={user?.profileImageUrl} />
            <AvatarFallback className="bg-gradient-to-br from-secondary to-purple-600 text-white">
              {user?.firstName?.[0] || user?.email?.[0] || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-800" data-testid="text-user-name">
              {user?.firstName || 'Developer'}
            </p>
            <p className="text-xs text-muted-gray" data-testid="text-user-level">
              Level {user?.level || 1} Coder
            </p>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.location.href = '/api/logout'}
            data-testid="button-logout"
          >
            <i className="fas fa-sign-out-alt"></i>
          </Button>
        </div>
      </div>
    </header>
  );
}
