"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type AdminContextValue = {
 theme: Theme;
 toggleTheme: () => void;
 toasts: Toast[];
 addToast: (toast: Omit<Toast, "id">) => void;
 removeToast: (id: string) => void;
};

type Toast = {
 id: string;
 type: "success" | "error" | "info" | "warning";
 title: string;
 message?: string;
};

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
 const [theme, setTheme] = useState<Theme>(() => {
 if (typeof window === "undefined") return "light";
 return (localStorage.getItem("fdn-admin-theme") as Theme | null) ?? "light";
 });
 const [toasts, setToasts] = useState<Toast[]>([]);

 useEffect(() => {
 localStorage.setItem("fdn-admin-theme", theme);
 }, [theme]);

 const toggleTheme = useCallback(() => {
 setTheme((t) => (t === "light" ? "dark" : "light"));
 }, []);

 const addToast = useCallback((toast: Omit<Toast, "id">) => {
 const id = Date.now().toString();
 setToasts((prev) => [...prev, { ...toast, id }]);
 setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
 }, []);

 const removeToast = useCallback((id: string) => {
 setToasts((prev) => prev.filter((t) => t.id !== id));
 }, []);

 return (
 <AdminContext.Provider value={{ theme, toggleTheme, toasts, addToast, removeToast }}>
 <div className={`admin-theme min-h-full ${theme === "dark" ? "admin-dark" : ""}`}>
 {children}
 </div>
 </AdminContext.Provider>
 );
}

export function useAdmin() {
 const ctx = useContext(AdminContext);
 if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
 return ctx;
}
