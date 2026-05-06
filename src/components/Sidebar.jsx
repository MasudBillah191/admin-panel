import { NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
  { to: "/orders", label: "Orders" },
  { to: "/users", label: "Users" }
];

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-900 p-4 text-white">
      <h2 className="mb-6 text-xl font-bold">Ecom Admin</h2>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded px-3 py-2 text-sm font-medium ${
                isActive ? "bg-blue-600 text-white" : "text-slate-200 hover:bg-slate-800"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        className="mt-auto rounded bg-slate-800 px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-700"
        onClick={() => {
          localStorage.removeItem("user");
          navigate("/");
        }}
      >
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
