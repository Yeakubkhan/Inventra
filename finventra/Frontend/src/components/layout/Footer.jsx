import {
    Globe,
    Mail,
    ShieldCheck,
    Boxes,
    LifeBuoy,
    ArrowUpRight,
} from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-slate-200/80 bg-linear-to-b from-white to-slate-50/80">
            <div className="mx-auto my-2 max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                {/* Top Section */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
                    {/* Brand & Tagline */}
                    <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left">
                        <a href="/" className="group flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200 transition-transform duration-200 group-hover:scale-105">
                                <Boxes size={20} />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-slate-900">
                                Inventra
                            </span>
                        </a>

                        <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
                            Smart inventory management, made simple. Track stock, orders, and analytics in real time.
                        </p>

                        {/* Live System Status Badge */}
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-700">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                            </span>
                            All systems operational
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 md:col-span-4">
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                                Workspace
                            </h3>
                            <ul className="mt-3 space-y-2.5 text-center md:text-left">
                                <li>
                                    <a
                                        href="/dashboard"
                                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                                    >
                                        Dashboard
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/products"
                                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                                    >
                                        Products
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/category"
                                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                                    >
                                        Categories
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                                Support
                            </h3>
                            <ul className="mt-3 space-y-2.5 text-center md:text-left">
                                <li>
                                    <a
                                        href="/help"
                                        className="inline-flex items-center gap-1 text-sm text-slate-500 transition hover:text-indigo-600"
                                    >
                                        Help Center
                                        <ArrowUpRight size={13} className="opacity-60" />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/privacy"
                                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                                    >
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="mailto:support@inventra.com"
                                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                                    >
                                        Contact Support
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Action Icons */}
                    <div className="flex flex-col items-center md:col-span-3 md:items-end">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                            Quick Connect
                        </h3>
                        <div className="mt-3 flex items-center gap-2.5">
                            <a
                                href="/help"
                                aria-label="Security & Help"
                                title="Security & Help"
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                                <ShieldCheck size={17} />
                            </a>

                            <a
                                href="/"
                                aria-label="Website"
                                title="Website"
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                                <Globe size={17} />
                            </a>

                            <a
                                href="mailto:support@inventra.com"
                                aria-label="Email Support"
                                title="Email Support"
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                                <Mail size={17} />
                            </a>

                            <a
                                href="/support"
                                aria-label="Support Ticket"
                                title="Support Ticket"
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                                <LifeBuoy size={17} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-4 text-xs text-slate-400 sm:flex-row">
                    <p>© {currentYear} Inventra. All rights reserved.</p>
                    <p className="text-slate-400">Version 1.0 • Inventory Management System</p>
                </div>
            </div>
        </footer>
    );
}
