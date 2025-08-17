import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertProjectSchema, insertChatMessageSchema, insertDeploymentSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Project routes
  app.get('/api/projects', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const projects = await storage.getUserProjects(userId);
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.post('/api/projects', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const projectData = insertProjectSchema.parse({ ...req.body, ownerId: userId });
      const project = await storage.createProject(projectData);
      res.json(project);
    } catch (error) {
      console.error("Error creating project:", error);
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  app.get('/api/projects/:id', isAuthenticated, async (req: any, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Error fetching project:", error);
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.put('/api/projects/:id', isAuthenticated, async (req: any, res) => {
    try {
      const updates = req.body;
      const project = await storage.updateProject(req.params.id, updates);
      res.json(project);
    } catch (error) {
      console.error("Error updating project:", error);
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  app.delete('/api/projects/:id', isAuthenticated, async (req: any, res) => {
    try {
      await storage.deleteProject(req.params.id);
      res.json({ message: "Project deleted successfully" });
    } catch (error) {
      console.error("Error deleting project:", error);
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // Chat routes
  app.get('/api/chat/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectId } = req.query;
      
      let messages;
      if (projectId) {
        messages = await storage.getProjectChatMessages(projectId as string);
      } else {
        messages = await storage.getUserChatMessages(userId);
      }
      
      res.json(messages);
    } catch (error) {
      console.error("Error fetching chat messages:", error);
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  app.post('/api/chat/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const messageData = insertChatMessageSchema.parse({ ...req.body, userId });
      
      // Save user message
      const userMessage = await storage.createChatMessage(messageData);
      
      // Get AI response from OpenRouter
      const openRouterResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.REPLIT_DOMAINS?.split(',')[0] || 'http://localhost:5000',
          'X-Title': 'CodeLeap Coding Platform'
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'You are a friendly AI coding assistant for CodeLeap, a Duolingo-inspired coding platform. Help users learn to code, debug issues, explain concepts, and provide coding challenges. Be encouraging and use emojis when appropriate.'
            },
            {
              role: 'user',
              content: messageData.content
            }
          ]
        })
      });

      if (!openRouterResponse.ok) {
        throw new Error(`OpenRouter API error: ${openRouterResponse.status}`);
      }

      const aiResponse = await openRouterResponse.json();
      const aiContent = aiResponse.choices[0]?.message?.content || "I'm sorry, I couldn't process that request.";
      const tokensUsed = aiResponse.usage?.total_tokens || 0;

      // Save AI response
      const aiMessage = await storage.createChatMessage({
        userId,
        projectId: messageData.projectId,
        content: aiContent,
        role: 'assistant',
        tokensUsed
      });

      res.json({ userMessage, aiMessage });
    } catch (error) {
      console.error("Error processing chat message:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  // Team routes
  app.get('/api/projects/:id/team', isAuthenticated, async (req: any, res) => {
    try {
      const teamMembers = await storage.getProjectTeamMembers(req.params.id);
      res.json(teamMembers);
    } catch (error) {
      console.error("Error fetching team members:", error);
      res.status(500).json({ message: "Failed to fetch team members" });
    }
  });

  // Deployment routes
  app.get('/api/projects/:id/deployments', isAuthenticated, async (req: any, res) => {
    try {
      const deployments = await storage.getProjectDeployments(req.params.id);
      res.json(deployments);
    } catch (error) {
      console.error("Error fetching deployments:", error);
      res.status(500).json({ message: "Failed to fetch deployments" });
    }
  });

  app.post('/api/projects/:id/deploy', isAuthenticated, async (req: any, res) => {
    try {
      const { platform } = req.body;
      const deploymentData = insertDeploymentSchema.parse({
        projectId: req.params.id,
        platform,
        status: 'pending'
      });
      
      const deployment = await storage.createDeployment(deploymentData);
      
      // Simulate deployment process (in real implementation, this would trigger actual deployment)
      setTimeout(async () => {
        try {
          await storage.updateDeployment(deployment.id, {
            status: 'success',
            url: `https://${req.params.id}.${platform}.app`
          });
        } catch (error) {
          console.error("Error updating deployment:", error);
        }
      }, 5000);
      
      res.json(deployment);
    } catch (error) {
      console.error("Error creating deployment:", error);
      res.status(500).json({ message: "Failed to create deployment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
