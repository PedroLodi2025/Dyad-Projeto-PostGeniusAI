"use client";

import * as React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  path: string;
}

export const SidebarItem = ({ icon: Icon, label, isActive, path }: SidebarItemProps) => {
  const navigate = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = path;
  };

  return (
    <button
      onClick={navigate}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
      )}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );
};