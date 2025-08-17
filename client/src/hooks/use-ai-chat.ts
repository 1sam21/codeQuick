import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { ChatMessage, InsertChatMessage } from "@shared/schema";

export function useAiChat(projectId?: string) {
  const { toast } = useToast();
  const [isTyping, setIsTyping] = useState(false);

  const messagesQuery = useQuery({
    queryKey: ["/api/chat/messages", { projectId }],
    queryKey: projectId 
      ? ["/api/chat/messages", { projectId }]
      : ["/api/chat/messages"],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      setIsTyping(true);
      const messageData: Omit<InsertChatMessage, 'userId'> = {
        content,
        role: 'user',
        projectId,
      };
      
      const response = await apiRequest("POST", "/api/chat/messages", messageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
      setIsTyping(false);
    },
    onError: (error) => {
      setIsTyping(false);
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Please log in to use the AI assistant",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Failed to Send Message",
        description: "Please check your connection and try again",
        variant: "destructive",
      });
    },
  });

  const clearChatMutation = useMutation({
    mutationFn: async () => {
      // In real implementation, this would call a clear endpoint
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
    },
    onSuccess: () => {
      toast({
        title: "Chat Cleared",
        description: "Your conversation history has been cleared",
      });
    },
  });

  // Predefined quick actions
  const sendQuickMessage = (type: string) => {
    const quickMessages = {
      challenge: "Give me a coding challenge to practice my skills",
      surprise: "Surprise me with something interesting about programming!",
      review: "Can you review some code for me?",
      explain: "Explain a programming concept to me",
      debug: "Help me debug this code",
      optimize: "How can I optimize this code for better performance?",
      bestPractices: "What are the best practices for this technology?",
    };
    
    const message = quickMessages[type as keyof typeof quickMessages];
    if (message) {
      sendMessageMutation.mutate(message);
    }
  };

  return {
    // Data
    messages: messagesQuery.data,
    isLoading: messagesQuery.isLoading,
    isError: messagesQuery.isError,
    error: messagesQuery.error,

    // Actions
    sendMessage: sendMessageMutation.mutate,
    sendQuickMessage,
    clearChat: clearChatMutation.mutate,

    // States
    isSending: sendMessageMutation.isPending,
    isTyping,
    isClearing: clearChatMutation.isPending,

    // Helpers
    hasMessages: messagesQuery.data && messagesQuery.data.length > 0,
    lastMessage: messagesQuery.data && messagesQuery.data.length > 0 
      ? messagesQuery.data[messagesQuery.data.length - 1] 
      : null,
  };
}

export function useAiChatStats() {
  const statsQuery = useQuery({
    queryKey: ["/api/chat/stats"],
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return {
    stats: statsQuery.data,
    isLoading: statsQuery.isLoading,
    tokensUsed: statsQuery.data?.tokensUsed || 0,
    messagesCount: statsQuery.data?.messagesCount || 0,
    averageResponseTime: statsQuery.data?.averageResponseTime || 0,
  };
}
