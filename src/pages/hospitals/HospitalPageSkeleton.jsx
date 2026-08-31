export default function HospitalPageSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="skeleton h-8 w-20"></div>
                <div className="skeleton h-3 w-14"></div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="card bg-base-100 border-base-300 border shadow-sm lg:col-span-2">
                    <div className="card-body p-6">
                        <div className="flex items-start gap-4">
                            <div className="skeleton h-14 w-14 shrink-0 rounded-xl"></div>
                            <div className="flex-1 space-y-2">
                                <div className="skeleton h-3 w-28"></div>
                                <div className="skeleton h-7 w-52"></div>
                                <div className="skeleton h-4 w-64"></div>
                            </div>
                        </div>

                        <div className="divider my-3" />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <div className="skeleton h-3 w-32"></div>
                                <div className="skeleton h-4 w-40"></div>
                            </div>
                        </div>

                        <div className="divider my-3" />

                        <div>
                            <div className="skeleton mb-2 h-3 w-32"></div>
                            <div className="skeleton h-3 w-full rounded-full"></div>
                            <div className="mt-2 flex flex-wrap gap-4">
                                <div className="skeleton h-3 w-24"></div>
                                <div className="skeleton h-3 w-32"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card bg-base-100 border-base-300 border shadow-sm">
                    <div className="card-body gap-3 p-5">
                        <div className="skeleton h-4 w-24"></div>
                        <div className="skeleton h-14 w-full rounded-lg"></div>
                        <div className="skeleton h-14 w-full rounded-lg"></div>
                        <div className="skeleton h-14 w-full rounded-lg"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
