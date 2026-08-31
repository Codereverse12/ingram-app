export default function Header() {
    return (
        <header className="bg-base-100 border-base-300 sticky top-0 z-20 flex items-center gap-3 border-b px-4 py-3 md:px-8">
            <label htmlFor="ingram-drawer" className="btn btn-square btn-ghost lg:hidden">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </label>
            <div className="flex-1">
                <div className="text-base-content/60 text-xs uppercase tracking-wider">Dashboard</div>
            </div>
        </header>
    );
}
