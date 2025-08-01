import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateCybersecurityResponse, analyzeSuspiciousContent } from "./services/gemini";
import { insertConversationSchema, insertMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get conversations for current user (mock user for demo)
  app.get("/api/conversations", async (req, res) => {
    try {
      // For demo purposes, using a mock user ID
      const conversations = await storage.getConversationsByUser("demo-user");
      res.json(conversations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  // Create new conversation
  app.post("/api/conversations", async (req, res) => {
    try {
      const validatedData = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation({
        ...validatedData,
        userId: "demo-user" // Mock user for demo
      });
      res.json(conversation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid conversation data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create conversation" });
      }
    }
  });

  // Get messages for a conversation
  app.get("/api/conversations/:id/messages", async (req, res) => {
    try {
      const { id } = req.params;
      const messages = await storage.getMessagesByConversation(id);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Send message and get AI response
  app.post("/api/conversations/:id/messages", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertMessageSchema.parse({
        ...req.body,
        conversationId: id
      });

      // Verify conversation exists
      const conversation = await storage.getConversation(id);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }

      // Save user message
      const userMessage = await storage.createMessage(validatedData);

      // Get conversation history for context
      const messages = await storage.getMessagesByConversation(id);
      const conversationHistory = messages.slice(-10).map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // Generate AI response
      const aiResponse = await generateCybersecurityResponse(
        validatedData.content,
        conversationHistory
      );

      // Save AI response
      const assistantMessage = await storage.createMessage({
        conversationId: id,
        role: "assistant",
        content: aiResponse,
        metadata: null
      });

      // Update conversation timestamp
      await storage.updateConversation(id, { updatedAt: new Date() });

      res.json({
        userMessage,
        assistantMessage
      });
    } catch (error) {
      console.error("Chat error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid message data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to process message" });
      }
    }
  });

  // Analyze suspicious content
  app.post("/api/analyze", async (req, res) => {
    try {
      const { content } = req.body;
      if (!content || typeof content !== "string") {
        return res.status(400).json({ message: "Content is required" });
      }

      const analysis = await analyzeSuspiciousContent(content);
      res.json(analysis);
    } catch (error) {
      console.error("Analysis error:", error);
      res.status(500).json({ message: "Failed to analyze content" });
    }
  });

  // Get security status (mock data for demo)
  app.get("/api/security-status", async (req, res) => {
    try {
      const securityStatus = {
        overall: "good",
        passwordStrength: "strong",
        networkSecurity: "secure",
        softwareUpdates: "pending",
        recentAlerts: [
          {
            id: "1",
            type: "phishing",
            severity: "high",
            title: "Phishing Attempt Blocked",
            description: "Suspicious email from fake-bank@gmail.com",
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
          },
          {
            id: "2",
            type: "scan",
            severity: "info",
            title: "Security Scan Complete",
            description: "No threats found in latest scan",
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: "3",
            type: "update",
            severity: "success",
            title: "Password Updated",
            description: "Email account password strengthened",
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
          }
        ]
      };
      res.json(securityStatus);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch security status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
