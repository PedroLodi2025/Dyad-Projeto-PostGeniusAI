"use client";

import { createClient as supabaseCreateClient } from "@supabase/auth-helpers-react";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL or Anon Key is not defined");
}

export const createClient = () => supabaseCreateClient(supabaseUrl, supabaseAnonKey);