export default function InstallationPageSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="skeleton h-8 w-20"></div>
                <div className="skeleton h-3 w-14"></div>
            </div>

            <div className="card bg-base-100 border-base-300 border shadow-sm">
                <div className="card-body p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-3">
                            <div className="skeleton h-3 w-40"></div>
                            <div className="skeleton h-7 w-56"></div>
                            <div className="skeleton h-4 w-44"></div>
                        </div>
                        <div className="space-y-2 text-right">
                            <div className="skeleton ml-auto h-3 w-24"></div>
                            <div className="skeleton ml-auto h-6 w-28"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card bg-base-100 border-base-300 border shadow-sm">
                <div className="card-body space-y-2 p-5">
                    <div className="skeleton h-3 w-10"></div>
                    <div className="skeleton h-4 w-48"></div>
                    <div className="skeleton h-3 w-64"></div>
                </div>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                <div className="card bg-base-100 border-base-300 border shadow-sm">
                    <div className="card-body p-5">
                        <div className="flex items-center justify-between">
                            <div className="skeleton h-4 w-24"></div>
                            <div className="skeleton h-5 w-8 rounded-full"></div>
                        </div>
                        <div className="skeleton mt-2 h-3 w-52"></div>

                        <div className="skeleton mt-4 h-48 w-full"></div>
                    </div>
                </div>

                <div className="card bg-base-100 border-base-300 border shadow-sm">
                    <div className="card-body p-5">
                        <div className="flex items-center justify-between">
                            <div className="skeleton h-4 w-40"></div>
                            <div className="skeleton h-5 w-8 rounded-full"></div>
                        </div>
                        <div className="skeleton mt-2 h-3 w-56"></div>

                        <div className="skeleton mt-4 h-48 w-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
