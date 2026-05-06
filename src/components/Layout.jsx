import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="flex bg-slate-100">
      <Sidebar />
      <main className="min-h-screen flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
