import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { SessionContextProvider } from "@supabase/auth-helpers-react";
import { createClient } from "@/utils/supabase/client";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreatePost from "./pages/CreatePost";
import Studio from "./pages/Studio";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Templates from "./pages/Templates";
import Schedule from "./pages/Schedule";
import Analytics from "./pages/Analytics";
import InstagramConnection from "./pages/InstagramConnection";
import InstagramConfig from "./pages/InstagramConfig";
import NotFound from "./pages/NotFound";

const supabase = createClient();

const App = () => (
  <SessionContextProvider supabaseClient={supabase}>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/create-post" element={<CreatePostWrapper />} />
        <Route path="/instagram-connection" element={<InstagramConnection />} />
        <Route path="/instagram-config" element={<InstagramConfig />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </SessionContextProvider>
);

// Wrapper component to handle URL parameters
const CreatePostWrapper = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const contentType = searchParams.get('type') as "single" | "carousel" | "story" || "single";

  return <CreatePost contentType={contentType} />;
};

export default App;