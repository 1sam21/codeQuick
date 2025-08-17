import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Mascot from "@/components/ui/mascot";
import { Badge } from "@/components/ui/badge";

interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  tokensUsed?: number;
  createdAt: string;
}

export default function AiChat() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: messages, isLoading } = useQuery({
    queryKey: ["/api/chat/messages"],
    enabled: !!user,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", "/api/chat/messages", {
        content,
        role: 'user'
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
      setMessage('');
      scrollToBottom();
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
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    sendMessageMutation.mutate(message.trim());
  };

  const handleQuickAction = (action: string) => {
    const quickMessages = {
      challenge: "Give me a coding challenge to practice my skills",
      surprise: "Surprise me with something interesting about programming!",
      review: "Can you review some code for me?",
      explain: "Explain a programming concept to me"
    };
    
    const messageContent = quickMessages[action as keyof typeof quickMessages];
    if (messageContent) {
      sendMessageMutation.mutate(messageContent);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-secondary to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center animate-pulse-slow">
          <i className="fas fa-robot text-white text-2xl"></i>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-page-title">AI Assistant</h1>
        <p className="text-muted-gray">Your friendly coding companion, powered by OpenRouter API</p>
      </div>

      {/* Chat Interface */}
      <Card className="h-[600px] flex flex-col">
        {/* Chat Header */}
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary to-purple-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-robot text-white"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">CodeLeap AI</h3>
                <p className="text-sm text-green-500">● Online</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-accent text-white">
                <i className="fas fa-brain mr-1"></i>
                {user?.tokensUsed || 1250} tokens remaining
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction('challenge')}
                data-testid="button-challenge-me"
              >
                <i className="fas fa-dumbbell mr-1"></i>
                Challenge Me
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <div className="bg-gray-200 rounded-2xl p-4 max-w-md h-16"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : messages && messages.length > 0 ? (
            messages.map((msg: ChatMessage) => (
              <div key={msg.id} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'assistant' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-secondary text-white">
                      <i className="fas fa-robot text-xs"></i>
                    </AvatarFallback>
                  </Avatar>
                )}
                <div className={`rounded-2xl p-4 max-w-xs lg:max-w-md ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-sm' 
                    : 'bg-gray-50 border border-gray-100 rounded-tl-sm'
                }`}>
                  <p className={`${msg.role === 'user' ? 'text-white' : 'text-gray-800'} whitespace-pre-wrap`}>
                    {msg.content}
                  </p>
                  <span className={`text-xs mt-2 block ${
                    msg.role === 'user' ? 'text-green-200 text-right' : 'text-muted-gray'
                  }`}>
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </span>
                  {msg.tokensUsed && (
                    <span className="text-xs text-muted-gray block">
                      {msg.tokensUsed} tokens
                    </span>
                  )}
                </div>
                {msg.role === 'user' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-green-600 text-white">
                      {user?.firstName?.[0] || 'U'}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <Mascot type="wave" className="mx-auto mb-4" />
              <h3 className="font-semibold text-gray-700 mb-2">Hello! I'm your AI coding assistant 👋</h3>
              <p className="text-muted-gray mb-4">
                I can help you with debugging, code generation, explanations, and creative project ideas. 
                What would you like to work on today?
              </p>
            </div>
          )}

          {/* Loading indicator */}
          {sendMessageMutation.isPending && (
            <div className="flex items-start space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-secondary text-white">
                  <i className="fas fa-robot text-xs"></i>
                </AvatarFallback>
              </Avatar>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-sm p-4">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="border-t p-6">
          <div className="flex items-center space-x-4 mb-3">
            <div className="flex-1 relative">
              <Textarea
                placeholder="Ask me anything about coding..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                className="resize-none pr-12"
                rows={2}
                data-testid="input-message"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-2 text-gray-400 hover:text-secondary"
              >
                <i className="fas fa-paperclip"></i>
              </Button>
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim() || sendMessageMutation.isPending}
              className="bg-secondary hover:bg-purple-600"
              data-testid="button-send-message"
            >
              <i className="fas fa-paper-plane"></i>
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('challenge')}
              data-testid="button-ask-challenge"
            >
              <i className="fas fa-dumbbell mr-1 text-accent"></i>
              Ask for a challenge 💪
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('surprise')}
              data-testid="button-surprise-me"
            >
              <i className="fas fa-magic mr-1 text-accent"></i>
              Surprise me! ✨
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('review')}
              data-testid="button-review-code"
            >
              <i className="fas fa-search mr-1 text-secondary"></i>
              Review my code 🔍
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('explain')}
              data-testid="button-explain-concept"
            >
              <i className="fas fa-book mr-1 text-primary"></i>
              Explain a concept 📚
            </Button>
          </div>
          
          <div className="flex items-center justify-between mt-3 text-xs text-muted-gray">
            <span>💡 Try: "Help me debug this code" or "Explain async/await"</span>
            <span>{user?.tokensUsed || 1250} tokens remaining</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
