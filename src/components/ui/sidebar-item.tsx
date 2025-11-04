"use client";

import * as React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";

const LucideIcon = ({ name, ...props }: { name: string } & React.ComponentProps<"svg">) => {
  const Icon = Icons[name as keyof typeof Icons];
  if (!Icon) {
    return null;
  }
  return <Icon {...props} />;
};

interface SidebarItemProps {
  label: string;
  icon: string;
  path: string;
  isActive: boolean;
}

export const SidebarItem = ({ label, icon, path, isActive }: SidebarItemProps) => {
  return (
    <Link
      to={path}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
      )}
    >
      <LucideIcon name={icon} className="h-4 w-4" />
      {label}
    </Link>
  );
};