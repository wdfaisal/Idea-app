import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { hashPassword, requireAuth } from "./auth";
import passport from "passport";
import {
  insertUserSchema,
  insertProjectSchema,
  insertCommentSchema,
  insertProjectUpdateSchema,
  insertInvestmentSchema,
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth Routes
  app.post("/api/auth/register", async (req, res, next) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ error: "اسم المستخدم موجود مسبقاً" });
      }

      const existingEmail = await storage.getUserByEmail(userData.email);
      if (existingEmail) {
        return res.status(400).json({ error: "البريد الإلكتروني مستخدم مسبقاً" });
      }

      const hashedPassword = await hashPassword(userData.password);
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      req.login(user, (err) => {
        if (err) return next(err);
        res.json({ user: { ...user, password: undefined } });
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  });

  app.post("/api/auth/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) return next(err);
      if (!user) {
        return res.status(401).json({ error: info.message || "فشل تسجيل الدخول" });
      }

      req.login(user, (err) => {
        if (err) return next(err);
        res.json({ user: { ...user, password: undefined } });
      });
    })(req, res, next);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ error: "فشل تسجيل الخروج" });
      }
      res.json({ message: "تم تسجيل الخروج بنجاح" });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (req.isAuthenticated()) {
      const user = req.user as any;
      res.json({ user: { ...user, password: undefined } });
    } else {
      res.status(401).json({ error: "غير مسجل الدخول" });
    }
  });

  // Projects Routes
  app.get("/api/projects", async (req, res, next) => {
    try {
      const { category, search } = req.query;
      const projects = await storage.getAllProjects({
        category: category as string,
        search: search as string,
      });
      res.json(projects);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/projects/:id", async (req, res, next) => {
    try {
      const projectId = parseInt(req.params.id);
      const project = await storage.getProject(projectId);
      
      if (!project) {
        return res.status(404).json({ error: "المشروع غير موجود" });
      }

      const updates = await storage.getProjectUpdates(projectId);
      const comments = await storage.getProjectComments(projectId);
      const investments = await storage.getProjectInvestments(projectId);
      const author = await storage.getUser(project.authorId);

      res.json({
        ...project,
        updates,
        comments,
        backers: investments.length,
        author: author ? { ...author, password: undefined } : null,
      });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/projects", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const projectData = insertProjectSchema.parse(req.body);
      
      const project = await storage.createProject({
        ...projectData,
        authorId: user.id,
      });

      res.status(201).json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  });

  app.patch("/api/projects/:id", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const projectId = parseInt(req.params.id);
      
      const existingProject = await storage.getProject(projectId);
      if (!existingProject) {
        return res.status(404).json({ error: "المشروع غير موجود" });
      }

      if (existingProject.authorId !== user.id) {
        return res.status(403).json({ error: "ليس لديك صلاحية لتعديل هذا المشروع" });
      }

      const projectData = req.body;
      const updated = await storage.updateProject(projectId, projectData);
      res.json(updated);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/projects/:id", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const projectId = parseInt(req.params.id);
      
      const existingProject = await storage.getProject(projectId);
      if (!existingProject) {
        return res.status(404).json({ error: "المشروع غير موجود" });
      }

      if (existingProject.authorId !== user.id) {
        return res.status(403).json({ error: "ليس لديك صلاحية لحذف هذا المشروع" });
      }

      await storage.deleteProject(projectId);
      res.json({ message: "تم حذف المشروع بنجاح" });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/projects/:id/comments", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const projectId = parseInt(req.params.id);
      
      const commentData = insertCommentSchema.parse({
        ...req.body,
        projectId,
        userId: user.id,
      });

      const comment = await storage.createComment(commentData);
      res.status(201).json(comment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  });

  app.post("/api/projects/:id/updates", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const projectId = parseInt(req.params.id);
      
      const project = await storage.getProject(projectId);
      if (!project || project.authorId !== user.id) {
        return res.status(403).json({ error: "ليس لديك صلاحية" });
      }

      const updateData = insertProjectUpdateSchema.parse({
        ...req.body,
        projectId,
      });

      const update = await storage.createProjectUpdate(updateData);
      res.status(201).json(update);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  });

  app.post("/api/projects/:id/invest", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const projectId = parseInt(req.params.id);
      
      const investmentData = insertInvestmentSchema.parse({
        ...req.body,
        projectId,
        investorId: user.id,
      });

      const investment = await storage.createInvestment(investmentData);
      res.status(201).json(investment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  });

  app.get("/api/users/:id", async (req, res, next) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "المستخدم غير موجود" });
      }

      const projects = await storage.getProjectsByAuthor(userId);
      const investments = await storage.getUserInvestments(userId);

      res.json({
        ...user,
        password: undefined,
        projects,
        investments,
      });
    } catch (error) {
      next(error);
    }
  });

  app.patch("/api/users/:id", requireAuth, async (req, res, next) => {
    try {
      const user = req.user as any;
      const userId = parseInt(req.params.id);
      
      if (user.id !== userId) {
        return res.status(403).json({ error: "ليس لديك صلاحية" });
      }

      const userData = req.body;
      delete userData.password;
      
      const updated = await storage.updateUser(userId, userData);
      res.json({ ...updated, password: undefined });
    } catch (error) {
      next(error);
    }
  });

  return httpServer;
}
