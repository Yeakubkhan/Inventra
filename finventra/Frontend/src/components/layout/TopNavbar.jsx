import { useNavigate } from 'react-router-dom'
import { useState } from "react";
import {
    Menu,
    Search,
    Bell,
    ChevronDown,
    User,
    Settings,
    LogOut,
} from "lucide-react";

export default function TopNavbar({ onMenuClick }) {
    const [profileOpen, setProfileOpen] = useState(false);
    const navigate = useNavigate();

    const profilepage = () => {
        navigate('/profile');
    };
    const settingspage = () => {
        navigate('/settings');
    };

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">

            {/* Left */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={23} />
                </button>

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Welcome Back, Nirmal!
                    </h2>

                    <p className="hidden text-xs text-slate-500 sm:block">
                        Manage your inventory efficiently.
                    </p>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 sm:gap-5">

                {/* Search */}
                <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 sm:flex">
                    <Search size={17} className="text-slate-400" />

                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-28 bg-transparent text-sm outline-none md:w-44"
                    />
                </div>

                {/* Notification */}
                <button className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100">
                    <Bell size={21} />

                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d5f2f2] font-bold text-[#164e63]">
                            NK
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-sm font-semibold text-slate-800">
                                Nirmal
                            </p>
                            <p className="text-xs text-slate-500">
                                Admin
                            </p>
                        </div>

                        <ChevronDown size={16} className="hidden text-slate-400 sm:block" />
                    </button>

                    {profileOpen && (
                        <>
                            <button
                                aria-label="Close profile menu"
                                onClick={() => setProfileOpen(false)}
                                className="fixed inset-0 z-10 cursor-default"
                            />

                            <div className="absolute right-0 z-20 mt-3 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                                <button onClick={profilepage} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
                                    <User size={17} />
                                    My Profile
                                </button>

                                <button onClick={settingspage} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
                                    <Settings size={17} />
                                    Settings
                                </button>

                                <hr className="my-2 border-slate-100" />

                                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
