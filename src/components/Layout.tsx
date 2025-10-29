"use client";

import { Sidebar } from "@/components/Sidebar";
import { Outlet } from "react-router-dom";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Layout = () => (
  <>
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col ml-0 md:ml-64 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
    <MadeWithDyad />
  </>
);

export default Layout;