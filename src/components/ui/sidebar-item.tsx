"use client";

import * as React from "react";
import { Link } from "react-router-dom";
import * as icons from "lucide-react";
import { cn } from "@/lib/utils";

type IconName = keyof typeof icons;

interface SidebarItemProps {
  label: string;
  icon: string;
  path: string;
  isActive: boolean;
}

export const SidebarItem = ({ label, icon, path, isActive }: SidebarItemProps) => {
  const IconComponent = icons[icon as IconName];

  if (!IconComponent) {
    console.error(`Icon not found: ${icon}`);
    return null;
  }

  return (
    <Link
      to={path}
      className={cn(
        "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      )}
    >
      <IconComponent className="mr-3 h-5 w-5" />
      <span>{label}</span>
    </Link>
  );
};