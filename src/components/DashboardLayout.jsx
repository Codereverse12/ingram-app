import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
    return (
        <div className="drawer lg:drawer-open bg-base-200 min-h-screen">
            <input id="ingram-drawer" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">
                <Header />
                <main className="p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
            <Sidebar />
        </div>
    );
}