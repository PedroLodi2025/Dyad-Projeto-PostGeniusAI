"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";

// Use type import only to avoid circular dependency
type SupabaseClient = any;

export const useUser = () => {
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchUser = async () => {
      // Dynamically import to avoid circular dependency
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error("Error fetching user:", error);
      } else {
        setUser(user);
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  return { user, loading };
};