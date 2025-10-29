"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { usePathname, Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

export interface SidebarItemProps {
  label: string;
  icon: string;
  path: string;
  isActive?: boolean;
}

export const SidebarItem = ({ label, icon, path, isActive }: SidebarItemProps) => {
  const pathname = usePathname();
  const Icon = React.useMemo(() => React.lazy(() => import(`lucide-react/${icon}`)), [icon]);

  return (
    <Link
      to={path}
      className={cn(
        "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <React.Suspense fallback={<div className="w-4 h-4" />}>
            <Icon className="w-4 h-4 mr-2" />
          </React.Suspense>
      <span>{label}</span>
    </Link>
  );
};