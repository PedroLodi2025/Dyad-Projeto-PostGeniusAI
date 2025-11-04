import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SessionContextProvider } from "@supabase/auth-helpers-react";
import { createClient } from "@/utils/supabase/client";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Templates from "./pages/Templates";
import Schedule from "./pages/Schedule";
import Analytics from "./pages/Analytics";
import InstagramConnection from "./pages/InstagramConnection";
import InstagramConfig from "./pages/InstagramConfig";
import NotFound from "./pages/NotFound";
import CreatePost from "./pages/CreatePost";
import { Toaster } from "@/components/ui/sonner";

const supabase = createClient();

const App = () => (
  <SessionContextProvider supabaseClient={supabase}>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/instagram-connection" element={<InstagramConnection />} />
        <Route path="/instagram-config" element={<InstagramConfig />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  </SessionContextProvider>
);

export default App;