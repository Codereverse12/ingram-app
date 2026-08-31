import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import TableSkeleton from '../common/TableSkeleton';
import RowActionsMenu from '../common/RowActionsMenu';
import { useApi } from '../../contexts/ApiProvider';
import DateTime from '../common/DateTime';


export default function Installations() {
    const [installations, setInstallations] = useState();
    const api = useApi();
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            const response = await api.get('/installations');
            if (response.ok) {
                setInstallations(response.body.data);
            }
            else {
                setInstallations(null);
            }
        })();
    }, [api]);

    return (
        <>
            {installations === undefined ?
                <TableSkeleton columns={5} />
                :
                <div className="card bg-base-100 border-base-300 border shadow-sm">
                    <div className="card-body gap-4 p-4 md:p-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <label className="input input-bordered input-sm flex items-center gap-2 md:w-72">
                                <svg className="h-4 w-4 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                                </svg>
                                <input type="search" placeholder="Search…" className="grow" />
                            </label>
                            <div className="text-base-content/60 ml-auto text-xs">1 of 7</div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="table-zebra table">
                                <thead>
                                    <tr>
                                        <th>
                                            <button className="inline-flex items-center gap-1 hover:underline">
                                                Hospital
                                            </button>
                                        </th>
                                        <th>
                                            <button className="inline-flex items-center gap-1 hover:underline">
                                                Date
                                            </button>
                                        </th>
                                        <th>
                                            <button className="inline-flex items-center gap-1 hover:underline">
                                                Equipments
                                            </button>
                                        </th>
                                        <th>
                                            <button className="inline-flex items-center gap-1 hover:underline">
                                                Technicians
                                            </button>
                                        </th>
                                        <th className="w-1"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {installations === null ?
                                        <tr>
                                            <td colSpan={5} className="text-base-content/50 py-10 text-center">
                                                Could not retrieve installations
                                            </td>
                                        </tr>
                                        :
                                        installations.length === 0 ?
                                            <tr>
                                                <td colSpan={5} className="text-base-content/50 py-10 text-center">
                                                    No records
                                                </td>
                                            </tr>
                                            :
                                            installations?.map((installation) =>
                                                <tr key={installation.id} className="hover cursor-pointer" onClick={() => navigate(`/dashboard/installations/${installation.id}`)}>
                                                    <td className="font-medium">{installation.hospital.name}</td>
                                                    <td className="font-mono text-xs">
                                                        <DateTime isoString={installation.install_date} />
                                                    </td>
                                                    <td>{installation.equipments.length} equipment
                                                        {installation.equipments.length === 1 ? "" : "s"}
                                                    </td>
                                                    <td>{installation.users.length} technician
                                                        {installation.users.length === 1 ? "" : "s"}
                                                    </td>
                                                    <td className="text-right">
                                                        <RowActionsMenu
                                                            onView={() => console.log('view', installation.id)}
                                                            onEdit={() => console.log('edit', installation.id)}
                                                            onDelete={() => console.log('delete', installation.id)}
                                                        />
                                                    </td>
                                                </tr>
                                            )}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="text-base-content/60 text-xs">Page 1 of 7</div>
                            <div className="join">
                                <button className="join-item btn btn-sm" disabled={false}>«</button>
                                <button className="join-item btn btn-sm" disabled={false}>»</button>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    );
}
