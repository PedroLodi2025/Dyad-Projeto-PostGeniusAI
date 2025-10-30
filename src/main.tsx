import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import Layout from "./components/Layout";

const AppWithLayout = () => (
  <Layout>
    <App />
  </Layout>
);

createRoot(document.getElementById("root")!).render(<AppWithLayout />);