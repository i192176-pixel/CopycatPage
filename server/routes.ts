import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Lead request submission endpoint
  app.post("/api/lead-requests", async (req, res) => {
    try {
      const validatedData = insertLeadRequestSchema.parse(req.body);
      const leadRequest = await storage.createLeadRequest(validatedData);
      
      res.status(201).json({
        success: true,
        message: "Request submitted successfully",
        data: leadRequest
      });
    } catch (error) {
      console.error("Error creating lead request:", error);
      res.status(400).json({
        success: false,
        message: "Invalid request data",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get all lead requests (for admin purposes)
  app.get("/api/lead-requests", async (req, res) => {
    try {
      const leadRequests = await storage.getLeadRequests();
      res.json({
        success: true,
        data: leadRequests
      });
    } catch (error) {
      console.error("Error fetching lead requests:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch requests"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
