"use client";
import { create } from "zustand";
import type { Role } from "@/types";

interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
    avatar?: string;
    institution: string;
  } | null;
  login: (role: Role) => void;
  logout: () => void;
}

const ROLE_USERS: Record<Role, AuthState["user"]> = {
  STUDENT: {
    id: "st-demo",
    name: "Aditya Kumar",
    email: "aditya.kumar@iitb.ac.in",
    role: "STUDENT",
    institution: "IIT Bombay",
  },
  ALUMNI: {
    id: "al-demo",
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    role: "ALUMNI",
    institution: "IIT Bombay",
  },
  ADMIN: {
    id: "ad-demo",
    name: "Dr. Rajesh Verma",
    email: "admin@iitb.ac.in",
    role: "ADMIN",
    institution: "IIT Bombay",
  },
  FACULTY: {
    id: "fa-demo",
    name: "Prof. Anita Roy",
    email: "anita.roy@iitb.ac.in",
    role: "FACULTY",
    institution: "IIT Bombay",
  },
  RECRUITER: {
    id: "re-demo",
    name: "HR Portal",
    email: "hr@company.com",
    role: "RECRUITER",
    institution: "IIT Bombay",
  },
  SUPER_ADMIN: {
    id: "sa-demo",
    name: "Platform Admin",
    email: "superadmin@alumninexus.io",
    role: "SUPER_ADMIN",
    institution: "AlumniNexus",
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: (role: Role) => set({ isAuthenticated: true, user: ROLE_USERS[role] }),
  logout: () => set({ isAuthenticated: false, user: null }),
}));

interface UIState {
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  notificationPanelOpen: boolean;
  cmdKOpen: boolean;
  toggleSidebar: () => void;
  toggleMobileMenu: () => void;
  toggleNotificationPanel: () => void;
  toggleCmdK: () => void;
  closeCmdK: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  notificationPanelOpen: false,
  cmdKOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  toggleNotificationPanel: () => set((s) => ({ notificationPanelOpen: !s.notificationPanelOpen })),
  toggleCmdK: () => set((s) => ({ cmdKOpen: !s.cmdKOpen })),
  closeCmdK: () => set({ cmdKOpen: false }),
}));
