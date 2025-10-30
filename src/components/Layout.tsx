"use client";

import { Outlet } from "react-router-dom";

const Layout = () => (
  <div className="min-h-screen">
    <Outlet />
  </div>
);

export default Layout;