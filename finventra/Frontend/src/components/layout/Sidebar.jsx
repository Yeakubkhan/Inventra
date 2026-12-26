
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    ShoppingCart,
    BadgeDollarSign,
    UsersRound,
    Store,
    BarChart3,
    Trash,
    Settings,
    Boxes,
    X,
} from "lucide-react";

const menus = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Products", path: "/products", icon: ShoppingCart },
    { name: "Sales", path: "/sales", icon: BadgeDollarSign },
    { name: "Customers", path: "/customers", icon: UsersRound },
    { name: "Category", path: "/category", icon: Store },
    { name: "Reporting", path: "/reporting", icon: BarChart3 },
    { name: "Trash", path: "/trash", icon: Trash },
    { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
    return (
        <>
            {/* Mobile Overlay */}
            {open && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#164e63] text-white transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
                    } lg:translate-x-0`}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-white/15 p-2">
                            <Boxes size={25} />
                        </div>

                        <h1 className="text-2xl font-bold tracking-wide">
                            Inventra
                        </h1>
                    </div>

                    <button onClick={onClose} className="lg:hidden">
                        <X size={22} />
                    </button>
                </div>


                {/* Navigation */}
                <nav className="mt-7 flex-1 space-y-2 overflow-y-auto px-4">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-cyan-100/50">
                        Main Menu
                    </p>

                    {menus.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                                        ? "bg-[#d5f2f2] text-[#164e63]"
                                        : "text-cyan-50/80 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

            </aside>
        </>
    );
}
