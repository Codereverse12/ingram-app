export default function TableSkeleton({ rows = 5, columns = 4 }) {
    return (
        <div className="card bg-base-100 border-base-300 border shadow-sm">
            <div className="card-body gap-4 p-4 md:p-5">
                <div className="flex flex-wrap items-center gap-2">
                    <div className="skeleton h-4 w-72"></div>
                    <div className="skeleton ml-auto h-4 w-24"></div>
                </div>
                <table className="table">
                    <thead>
                        <tr>
                            {Array.from({ length: columns }).map((_, i) => (
                                <th key={i}>
                                    <div className="skeleton h-4 w-20"></div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: rows }).map((_, rowIndex) => (
                            <tr key={rowIndex}>
                                {Array.from({ length: columns }).map((_, colIndex) => (
                                    <td key={colIndex}>
                                        <div className="skeleton h-4 w-full max-w-[8rem]"></div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}