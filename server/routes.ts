import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema } from "@shared/schema";
import QRCode from "qrcode";

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter subscription endpoint
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const newsletter = await storage.subscribeNewsletter(validatedData);
      
      res.json({
        success: true,
        data: newsletter,
        message: "Успешно подписались на рассылку!",
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Ошибка при подписке",
      });
    }
  });

  // Get all newsletter subscriptions (для админки в будущем)
  app.get("/api/newsletter/list", async (req, res) => {
    try {
      const newsletters = await storage.getAllNewsletters();
      res.json({
        success: true,
        data: newsletters,
        count: newsletters.length,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message || "Ошибка при получении списка",
      });
    }
  });

  // Generate QR code endpoint
  app.post("/api/qr/generate", async (req, res) => {
    try {
      const { url, size = 200 } = req.body;
      
      if (!url) {
        return res.status(400).json({
          success: false,
          message: "URL is required",
        });
      }

      const qrCodeDataUrl = await QRCode.toDataURL(url, {
        width: size,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });

      res.json({
        success: true,
        data: {
          qrCode: qrCodeDataUrl,
          url,
        },
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message || "Ошибка при генерации QR-кода",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      success: true,
      message: "Server is running",
      timestamp: new Date().toISOString(),
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
