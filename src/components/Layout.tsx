"use client";

import { Outlet } from "react-router-dom";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Layout = () => (
  <>
    <div className="min-h-screen bg-gray-50">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
    <MadeWithDyad />
  </>
);

export default Layout;