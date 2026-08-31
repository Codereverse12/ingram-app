import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApi } from '../../contexts/ApiProvider';
import HospitalPageSkeleton from "./HospitalPageSkeleton";
import NotFound from '../../components/common/NotFound';
import BackBar from '../../components/common/BackBar';
import DateTime from '../../components/common/DateTime';
import StatTile from '../../components/common/StatTile';

export default function HospitalPage() {
    const { hospitalId } = useParams();
    const [hospital, setHospital] = useState();
    const api = useApi();

    useEffect(() => {
        (async () => {
            const response = await api.get('/hospitals/' + hospitalId);
            setHospital(response.ok ? response.body : null);
        })();
    }, [hospitalId, api]);

    return (
        <>
            {hospital === undefined ?
                <HospitalPageSkeleton />
                :
                hospital === null ?
                    <NotFound to='/dashboard/hospitals' />
                    :
                    <div className="space-y-6">
                        <BackBar to='/dashboard/hospitals' id={hospital.id} />

                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                            <div className="card bg-base-100 border-base-300 border shadow-sm lg:col-span-2">
                                <div className="card-body p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-info/10 text-info grid h-14 w-14 shrink-0 place-items-center rounded-xl">
                                            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                                                <path d="M12 3l9 4v13H3V7l9-4zM10 21v-6h4v6" strokeLinejoin="round" />
                                                <path d="M12 9v4M10 11h4" strokeLinecap="round" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-base-content/60 text-xs uppercase tracking-wider">Partner facility</div>
                                            <h2 className="text-2xl font-bold">{hospital.name}</h2>
                                            <div className="text-base-content/70 mt-1 flex items-start gap-1 text-sm">
                                                <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                    <path d="M12 22s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" />
                                                    <circle cx="12" cy="10" r="2.5" />
                                                </svg>
                                                {hospital.address}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="divider my-3" />

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <div className="text-base-content/60 text-xs uppercase tracking-wider">Primary contact</div>
                                            <div className="mt-1 text-sm font-semibold">{hospital.address_line}</div>
                                            {/* <a className="link link-primary text-xs" href={`mailto:${hospital.contact.replace(/\s+/g, ".").toLowerCase()}@${hospital.name.split(" ")[0].toLowerCase()}.org`}>
                                                Send message
                                            </a> */}
                                        </div>
                                    </div>

                                    <div className="divider my-3" />

                                    <div>
                                        <div className="text-base-content/60 mb-2 text-xs uppercase tracking-wider">Installation mix</div>
                                        <div className="border-base-300 flex h-3 w-full overflow-hidden rounded-full border">
                                            <div
                                                className="bg-primary h-full"
                                                style={{ width: "66%" }}
                                            />
                                            <div
                                                className="bg-warning h-full"
                                                style={{ width: "33%" }}
                                            />
                                        </div>
                                        <div className="mt-2 flex flex-wrap gap-4 text-xs">
                                            <span className="flex items-center gap-1.5"><span className="bg-primary h-2 w-2 rounded-full" /> Sales · <b>2</b></span>
                                            <span className="flex items-center gap-1.5"><span className="bg-warning h-2 w-2 rounded-full" /> Replacements · <b>1</b></span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card bg-base-100 border-base-300 border shadow-sm">
                                <div className="card-body gap-3 p-5">
                                    <h3 className="text-base font-semibold">At a glance</h3>
                                    <StatTile label="Total installations" value={2} tone="primary" />
                                    <StatTile label="Distinct devices" value={3} />
                                    <StatTile label="Scheduled" value={1} tone="warning" />
                                </div>
                            </div>
                        </div>

                        {/* <div className="card bg-base-100 border-base-300 border shadow-sm">
                            <div className="card-body p-5">
                                <h3 className="text-base font-semibold">Deployed equipment</h3>
                                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {hInstalls.length === 0 && <div className="text-base-content/50 text-sm">Nothing deployed here yet.</div>}
                                    {hInstalls.map((i) => {
                                        const eq = equipments.find((e) => e.id === i.equipmentId);
                                        const t = typeOf(i.id);
                                        return (
                                            <button
                                                key={i.id}
                                                className="border-base-300 hover:border-primary hover:bg-primary/5 group rounded-xl border p-4 text-left transition"
                                                onClick={() => onOpen({ entity: "installations", id: i.id })}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="text-sm font-semibold">{eq?.name ?? "—"}</div>
                                                    <StatusBadge status={i.status} />
                                                </div>
                                                <div className="text-base-content/60 mt-1 text-xs">{eq?.model} · {i.when}</div>
                                                <div className="mt-2 flex items-center justify-between">
                                                    <span className={`badge badge-xs ${t === "sale" ? "badge-primary" : "badge-warning"} badge-soft`}>
                                                        {t === "sale" ? "Sale" : "Replacement"}
                                                    </span>
                                                    <span className="text-base-content/40 font-mono text-[10px]">{i.id}</span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div> */}
                    </div>
            }
        </>
    );
}