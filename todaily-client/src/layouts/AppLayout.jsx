import { useState } from "react"
import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"

/*
* Layout applied to all private page
*/
export default function AppLayout() {
    // read logout
    const { logout } = useAuth()
    // get navigate function so we can redirect after logout
    const navigate = useNavigate()

    // collapsed sidebar state
    const [collapsed, setCollapsed] = useState(false)

    // style preset
    const linkBase = "group flex items-center gap-3 rounded-xl px-3 py-2 text-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300";
    const active   = "bg-pink-100 text-slate-800";    
    const inactive = "text-slate-700 hover:bg-pink-50 hover:text-slate-900"; 
    const iconBase = "material-symbols-rounded text-[20px] leading-none transition-colors";
    const iconActive   = "text-pink-600 [font-variation-settings:'FILL'_1,'wght'_500,'GRAD'_0,'opsz'_24]";
    const iconInactive = "text-slate-500 group-hover:text-slate-700";

    return (
        // create 2 column css grid fixed left sidebar right flex container
        <div className={`h-dvh w-full grid overflow-hidden ${ 
                collapsed ? "grid-cols-[64px_minmax(0,1fr)]" : "grid-cols-[220px_minmax(0,1fr)]"
            }`}
        >
            {/* Sidebar */}
            <aside className="bg-white border-r flex flex-col">
                {/* Header at top of sidebar */}
                <div className="p-4 border-b flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                        <div className={`${collapsed ? "hidden" : "block"} text-xl font-bold`}>ToDaily</div>
                        <div className={`${collapsed ? "hidden" : "block"} text-xs text-gray-500`}>v0.1</div>
                    </div>
                    
                    {/* Collapse/expand toggle */}
                    <button
                        type="button"
                        onClick={() => setCollapsed(v => !v)}
                        aria-label="Toggle sidebar"
                        className="inline-flex h-10 w-6 items-center rounded-md
                                    bg-transparent hover:bg-pink-100 justify-center
                                    focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 transition"
                        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        <span className="material-symbols-rounded align-middle text-[19px] text-gray-400 relative leading-none">
                            {collapsed ? "dock_to_right" : "dock_to_left"}
                        </span>
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className={`flex-1 overflow-y-auto p-3 space-y-1 flex flex-col ${collapsed ? "items-center" : ""}`}>
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) => 
                            `${linkBase} ${isActive? active : inactive}`
                        }
                        title="Homepage"
                    >
                        {({ isActive }) => (       
                            <>
                            <span className={`${iconBase} ${isActive ? iconActive : iconInactive} leading-none relative -top-[0.5px]`}>
                                home
                            </span>
                            <span className={`${collapsed ? "hidden" : "inline"} truncate`}>
                                Homepage
                            </span>
                            </>
                        )}
                    </NavLink>

                    <NavLink
                        to="/todos"
                        className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
                        title="ToDo List"
                    >
                        {({ isActive }) => (       
                            <>
                            <span className={`${iconBase} ${isActive ? iconActive : iconInactive} leading-none relative -top-[0.5px]`}>
                                format_list_bulleted
                            </span>
                            <span className={`${collapsed ? "hidden" : "inline"} truncate`}>
                                To-Do List
                            </span>
                            </>
                        )}
                    </NavLink>

                    <NavLink
                        to="/diary"
                        className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
                        title="Diary"
                    >
                        {({ isActive }) => (       
                            <>
                            <span className={`${iconBase} ${isActive ? iconActive : iconInactive} leading-none relative -top-[0.5px]`}>
                                book_ribbon
                            </span>
                            <span className={`${collapsed ? "hidden" : "inline"} truncate`}>
                                Diary
                            </span>
                            </>
                        )}
                    </NavLink>

                    <NavLink
                        to="/calendar"
                        className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
                        title="Calendar"
                    >
                        {({ isActive }) => (       
                            <>
                            <span className={`${iconBase} ${isActive ? iconActive : iconInactive} leading-none relative -top-[0.5px]`}>
                                calendar_month
                            </span>
                            <span className={`${collapsed ? "hidden" : "inline"} truncate`}>
                                Calendar
                            </span>
                            </>
                        )}
                    </NavLink>
                </nav>

                {/* Push logout to bottom */}
                <div className="p-3 sticky bottom-0 bg-white border-t">
                    <button
                    onClick={() => { logout(); navigate("/login", { replace: true }); }}
                    className="w-full rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
                    title="Log out"
                    >
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Log Out</span>
                    <span className={`${collapsed ? "inline" : "hidden"} font-medium`}>⎋</span>
                    </button>
                </div>
            </aside>

            {/* Right side (all the active content on the page) */}
            <main className="bg-pink-50 min-w-0 p-4 sm:p-6">
                <div className="w-full mx-auto max-w-screen-2xl">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}