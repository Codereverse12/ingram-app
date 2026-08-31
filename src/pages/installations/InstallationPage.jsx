import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApi } from '../../contexts/ApiProvider';
import InstallationPageSkeleton from "./InstallationPageSkeleton";
import NotFound from '../../components/common/NotFound';
import BackBar from '../../components/common/BackBar';
import DateTime from '../../components/common/DateTime';


export default function InstallationPage() {
    const { installationId } = useParams();
    const [installation, setInstallation] = useState();
    const api = useApi();

    useEffect(() => {
        (async () => {
            const response = await api.get('/installations/' + installationId);
            setInstallation(response.ok ? response.body : null);
        })();
    }, [installationId, api]);

    return (
        <>
            {installation === undefined ?
                <InstallationPageSkeleton />
                :
                installation === null ?
                    <NotFound to='/dashboard/installations' />
                    :
                    <div className="space-y-6">
                        <BackBar to='/dashboard/installations' id={installation.id} />

                        <div className="card bg-base-100 border-base-300 border shadow-sm">
                            <div className="card-body p-6">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <div className="text-base-content/60 text-xs uppercase tracking-wider">Installation work order</div>
                                        <h2 className="mt-1 text-2xl font-bold">{installation.hospital.name}</h2>
                                        <div className="text-base-content/70 text-sm">{installation.equipments.length} unit{installation.equipments.length === 1 ? "" : "s"} · {installation.users.length} technician{installation.users.length === 1 ? "" : "s"}</div>
                                        {/* <div className="mt-3 flex flex-wrap items-center gap-2">
                                            <span className={`badge ${installation.type === "sale" ? "badge-primary" : "badge-warning"} badge-soft gap-1`}>
                                                {installation.type === "sale" ? (
                                                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16l-1.5 12H5.5L4 7zM9 7V5a3 3 0 016 0v2" /></svg>
                                                ) : (
                                                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12a8 8 0 0114-5l2-2M20 12a8 8 0 01-14 5l-2 2M20 4v4h-4M4 20v-4h4" /></svg>
                                                )}
                                                {type === "sale" ? "Sale" : "Replacement"}
                                            </span>
                                            <StatusBadge status={i.status} />
                                        </div> */}
                                    </div>
                                    <div className="text-right">
                                        <div className="text-base-content/60 text-xs uppercase tracking-wider">Install date</div>
                                        <div className="font-mono text-lg font-bold">
                                            <DateTime isoString={installation.install_date} />
                                        </div>
                                        {/* {installation.type === "replacement" && (
                                            <>
                                                <div className="text-base-content/60 mt-2 text-xs uppercase tracking-wider">Removed date</div>
                                                <div className="font-mono text-sm">
                                                    {installation.removedDate ? (
                                                        installation.removedDate
                                                    ) : (
                                                        <span className="badge badge-ghost badge-sm">Pending pickup</span>
                                                    )}
                                                </div>
                                            </>
                                        )} */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link
                            className="card bg-base-100 border-base-300 hover:border-primary hover:bg-primary/5 w-full border text-left shadow-sm transition"
                            to={`/dashboard/hospitals/${installation.hospital.id}`}
                        >
                            <div className="card-body p-5">
                                <div className="text-base-content/60 text-xs uppercase tracking-wider">Site</div>
                                <div className="mt-1 text-base font-semibold">{installation.hospital.name}</div>
                                <div className="text-base-content/60 text-xs">{installation.hospital.address}</div>
                                <div className="link link-primary mt-2 text-xs">Open hospital →</div>
                            </div>
                        </Link>

                        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                            <div className="card bg-base-100 border-base-300 border shadow-sm">
                                <div className="card-body p-5">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-base font-semibold">Equipment</h3>
                                        <span className="badge badge-ghost badge-sm">{installation.equipments.length}</span>
                                    </div>
                                    <p className="text-base-content/60 text-xs">Units included in this installation.</p>
                                    <div className="mt-3 flex flex-col gap-2">
                                        {installation.equipments.map((equipment, idx) => (
                                            <Link
                                                key={equipment.id}
                                                className="border-base-300 hover:border-primary hover:bg-primary/5 flex items-center gap-3 rounded-lg border p-3 text-left transition"
                                                to={`/dashboard/equipments/${equipment.id}`}
                                            >
                                                <div className="bg-primary/10 text-primary grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-bold">
                                                    #{idx + 1}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="truncate text-sm font-semibold">{equipment.name}</div>
                                                    <div className="text-base-content/60 truncate text-xs">{equipment.model} · SN {equipment.serial_number}</div>
                                                </div>
                                                {/* <StatusBadge status={item.status} /> */}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="card bg-base-100 border-base-300 border shadow-sm">
                                <div className="card-body p-5">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-base font-semibold">Assigned technicians</h3>
                                        <span className="badge badge-ghost badge-sm">{installation.users.length}</span>
                                    </div>
                                    <p className="text-base-content/60 text-xs">Field team responsible for this job.</p>
                                    <div className="mt-3 flex flex-col gap-2">
                                        {installation.users.map((user) => (
                                            <Link
                                                key={user.id}
                                                className="border-base-300 hover:border-primary hover:bg-primary/5 flex items-center gap-3 rounded-lg border p-3 text-left transition"
                                                to={`/dashboard/users/${user.id}`}
                                            >
                                                <div className="avatar avatar-placeholder">
                                                    <div className="bg-neutral text-neutral-content w-9 rounded-full">
                                                        <span className="text-xs">{user.email[0].toUpperCase()}</span>
                                                    </div>
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="truncate text-sm font-semibold">{user.email}</div>
                                                    <div className="text-base-content/60 truncate text-xs">{user.role.name}</div>
                                                </div>
                                                <svg className="text-base-content/40 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* {installation.notes && (
                            <div role="alert" className="alert alert-info alert-soft">
                                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
                                    <circle cx="12" cy="12" r="9" />
                                </svg>
                                <div>
                                    <div className="text-sm font-semibold">Field notes</div>
                                    <div className="text-sm">{installation.notes}</div>
                                </div>
                            </div>
                        )} */}
                    </div>
            }
        </>
    );
}