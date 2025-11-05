"use client";

import * as React from "react";
import { SidebarItem } from "@/components/ui/sidebar-item";
import { useLocation } from "react-router-dom";
import { LayoutDashboard, User, Settings, Image, Calendar, BarChart3, Sparkles } from "lucide-react";

const SIDEBAR_ITEMS = [
  { id: 1, label: "Painel de Controle", icon: LayoutDashboard, path: "/dashboard" },
  { id: 2, label: "Estúdio Criativo", icon: Sparkles, path: "/create-post" },
  { id: 3, label: "Calendário", icon: Calendar, path: "/schedule" },
  { id: 4, label: "Métricas", icon: BarChart3, path: "/analytics" },
  { id: 5, label: "Configurações", icon: Settings, path: "/settings" },
];

export const Sidebar = () => {
  const location = useLocation();
  const activePath = location.pathname;

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-50">
      <div className="flex flex-col h-full border-r bg-sidebar">
        <div className="flex items-center justify-center h-24 px-4 border-b">
          <img 
            src="https://i.imgur.com/njPB1OC.png" 
            alt="PostGeniusAI Logo" 
            className="w-48 h-48 object-contain"
          />
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {SIDEBAR_ITEMS.map((item) => (
              <SidebarItem
                key={item.id}
                label={item.label}
                icon={item.icon}
                isActive={activePath === item.path}
                path={item.path}
              />
            ))}
          </nav>
        </div>
        <div className="border-t p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center mr-2">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-foreground">Usuário</span>
          </div>
        </div>
      </div>
    </aside>
  );
};