
import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function Breadcrumb({ items = [] }) {
    return (
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm">

            <Link
                to="/dashboard"
                className="flex items-center gap-1 text-slate-500 hover:text-[#164e63]"
            >
                <Home size={16} />
                Home
            </Link>

            {items.map((item, index) => (
                <div key={index} className="flex items-center gap-2">

                    <ChevronRight size={15} className="text-slate-400" />

                    {item.path && index !== items.length - 1 ? (
                        <Link
                            to={item.path}
                            className="text-slate-500 hover:text-[#164e63]"
                        >
                            {item.name}
                        </Link>
                    ) : (
                        <span className="font-medium text-[#164e63]">
                            {item.name}
                        </span>
                    )}

                </div>
            ))}
        </nav>
    );
}
//Usese
{/* <Breadcrumb
  items={[
    { name: "Inventory", path: "/inventory" },
    { name: "Products", path: "/inventory/products" },
    { name: "Add Product" },
  ]}
/> */}