export default function EquipmentDetailSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="skeleton h-8 w-20"></div>
                <div className="skeleton h-3 w-14"></div>
            </div>

            <div className="card bg-base-100 border-base-300 overflow-hidden border shadow-sm">
                <div className="from-primary/10 to-base-100 bg-gradient-to-br p-6">
                    <div className="flex flex-wrap items-start gap-5">
                        <div className="skeleton h-20 w-20 shrink-0 rounded-2xl"></div>
                        <div className="flex-1 space-y-3">
                            <div className="skeleton h-3 w-24"></div>
                            <div className="skeleton h-7 w-48"></div>
                            <div className="skeleton h-4 w-32"></div>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <div className="skeleton h-5 w-16 rounded-full"></div>
                                <div className="skeleton h-5 w-28 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
                <div className="card bg-base-100 border-base-300 border shadow-sm lg:col-span-3">
                    <div className="card-body p-5">
                        <div className="skeleton h-4 w-40"></div>
                        <div className="skeleton mt-2 h-3 w-56"></div>

                        <div className="skeleton mt-4 h-40 w-full"></div>
                    </div>
                </div>

                <div className="card bg-base-100 border-base-300 border shadow-sm lg:col-span-2">
                    <div className="card-body p-5">
                        <div className="skeleton h-4 w-28"></div>

                        <div className="skeleton mt-3 h-40 w-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}