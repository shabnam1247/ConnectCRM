
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserRound,
  Target,
  ShoppingCart,
  CheckSquare,
  BarChart3,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Leads", path: "/leads", icon: Target },
  { name: "Employees", path: "/employees", icon: UserRound },
  { name: "Sales", path: "/sales", icon: ShoppingCart },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Reports", path: "/reports", icon: BarChart3 },
];

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-6">
          <h1 className="text-2xl font-bold text-blue-400">
            ConnectCRM
          </h1>

          <button onClick={onClose} className="lg:hidden">
            <X size={22} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-800 p-4">
          <p className="text-xs text-slate-500">
            ConnectCRM v1.0
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Customer Relationship Management
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
