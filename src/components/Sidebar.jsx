import { NavLink } from "react-router-dom";
import clsx from "clsx";

export default function Sidebar() {
    return (
        <div className="drawer-side z-30">
            <label htmlFor="ingram-drawer" aria-label="close sidebar" className="drawer-overlay" />
            <aside className="bg-base-100 border-base-300 flex min-h-full w-72 flex-col border-r">
                <div className="border-base-300 flex items-center gap-3 border-b p-5">
                    <div className="bg-primary grid h-10 w-10 place-items-center rounded-xl">
                        <span className="text-lg font-black tracking-tight text-white">i</span>
                    </div>
                    <div>
                        <div className="text-lg font-bold leading-none">ingram</div>
                        <div className="text-base-content/60 mt-1 text-xs">Medical Equipment Ops</div>
                    </div>
                </div>

                <ul className="menu w-full flex-1 gap-1 p-3">
                    <li className="menu-title">Workspace</li>
                    <li>
                        <NavLink to="/dashboard" end className={({ isActive }) => isActive ? "menu-active font-semibold" : ""}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 12l9-9 9 9M4 10v10h6v-6h4v6h6V10" />
                            </svg>
                            Dashboard
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/equipments" className={({ isActive }) => isActive ? "menu-active font-semibold" : ""}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 7h16M4 12h16M4 17h10" />
                            </svg>
                            Equipments
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/hospitals" className={({ isActive }) => isActive ? "menu-active font-semibold" : ""}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3l9 4v13H3V7l9-4zM10 21v-6h4v6" />
                            </svg>
                            Hospitals
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/users" className={({ isActive }) => isActive ? "menu-active font-semibold" : ""}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 11a4 4 0 10-8 0 4 4 0 008 0zM3 21a9 9 0 0118 0" />
                            </svg>
                            Users
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/dashboard/installations" className={({ isActive }) => isActive ? "menu-active font-semibold" : ""}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3v18M3 12h18" />
                            </svg>
                            Installations
                        </NavLink>
                    </li>

                    {/* <li>
                        <NavLink to="/dashboard/services" className={({ isActive }) => isActive ? "menu-active font-semibold" : ""}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 6v6l4 2M12 22a10 10 0 110-20 10 10 0 010 20z" />
                            </svg>
                            Services
                        </NavLink>
                    </li> */}
                </ul>

                <div className="border-base-300 border-t p-4">
                    <div className="flex items-center gap-3">
                        <div className="avatar avatar-placeholder">
                            <div className="bg-neutral text-neutral-content w-10 rounded-full">
                                <span>YC</span>
                            </div>
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-semibold capitalize">yeabsira</div>
                            <div className="text-base-content/60 truncate text-xs">yeabsiracherinet@gmail.com</div>
                        </div>
                        <button
                            className="btn btn-ghost btn-sm btn-square"
                            aria-label="Sign out"
                            title="Sign out"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 12H3m0 0l4-4m-4 4l4 4M13 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4" />
                            </svg>
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    );
}