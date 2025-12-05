import type { User, Project, Comment, ProjectUpdate, Investment } from "@shared/schema";

const API_BASE = "/api";

interface AuthResponse {
  user: User;
}

interface ProjectDetailsResponse extends Project {
  updates: ProjectUpdate[];
  comments: Comment[];
  backers: number;
  author: User | null;
}

interface UserProfileResponse extends User {
  projects: Project[];
  investments: Investment[];
}

export const api = {
  // Auth
  async register(data: {
    username: string;
    password: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  }): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "فشل التسجيل");
    }
    return res.json();
  },

  async login(username: string, password: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "فشل تسجيل الدخول");
    }
    return res.json();
  },

  async logout(): Promise<void> {
    const res = await fetch(`${API_BASE}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل تسجيل الخروج");
  },

  async me(): Promise<AuthResponse | null> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      credentials: "include",
    });
    if (res.status === 401) return null;
    if (!res.ok) throw new Error("فشل جلب بيانات المستخدم");
    return res.json();
  },

  // Projects
  async getProjects(filters?: { category?: string; search?: string }): Promise<Project[]> {
    const params = new URLSearchParams();
    if (filters?.category && filters.category !== "all") {
      params.append("category", filters.category);
    }
    if (filters?.search) {
      params.append("search", filters.search);
    }
    const url = `${API_BASE}/projects${params.toString() ? `?${params}` : ""}`;
    const res = await fetch(url, { credentials: "include" });
    if (!res.ok) throw new Error("فشل جلب المشاريع");
    return res.json();
  },

  async getProject(id: number): Promise<ProjectDetailsResponse> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل جلب المشروع");
    return res.json();
  },

  async createProject(data: {
    title: string;
    description: string;
    longDescription?: string;
    category: string;
    image?: string;
    videoUrl?: string;
    goal: number;
    daysLeft: number;
  }): Promise<Project> {
    const res = await fetch(`${API_BASE}/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "فشل إنشاء المشروع");
    }
    return res.json();
  },

  async updateProject(id: number, data: Partial<Project>): Promise<Project> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل تحديث المشروع");
    return res.json();
  },

  async deleteProject(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل حذف المشروع");
  },

  // Comments
  async createComment(projectId: number, text: string): Promise<Comment> {
    const res = await fetch(`${API_BASE}/projects/${projectId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل إضافة التعليق");
    return res.json();
  },

  // Project Updates
  async createProjectUpdate(
    projectId: number,
    data: { title: string; content: string }
  ): Promise<ProjectUpdate> {
    const res = await fetch(`${API_BASE}/projects/${projectId}/updates`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل إضافة التحديث");
    return res.json();
  },

  // Investments
  async invest(projectId: number, amount: number): Promise<Investment> {
    const res = await fetch(`${API_BASE}/projects/${projectId}/invest`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل الاستثمار");
    return res.json();
  },

  // Users
  async getUser(id: number): Promise<UserProfileResponse> {
    const res = await fetch(`${API_BASE}/users/${id}`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل جلب بيانات المستخدم");
    return res.json();
  },

  async updateUser(id: number, data: Partial<User>): Promise<User> {
    const res = await fetch(`${API_BASE}/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) throw new Error("فشل تحديث البيانات");
    return res.json();
  },
};
