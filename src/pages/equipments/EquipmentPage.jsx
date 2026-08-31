import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApi } from '../../contexts/ApiProvider';
import EquipmentPageSkeleton from "./EquipmentPageSkeleton";
import NotFound from '../../components/common/NotFound';
import BackBar from '../../components/common/BackBar';

export default function EquipmentPage() {
    const { equipmentId } = useParams();
    const [equipment, setEquipment] = useState();
    const api = useApi();

    useEffect(() => {
        (async () => {
            const response = await api.get('/equipments/' + equipmentId);
            setEquipment(response.ok ? response.body : null);
        })();
    }, [equipmentId, api]);

    return (
        <>
            {equipment === undefined ?
                <EquipmentPageSkeleton />
                :
                equipment === null ?
                    <NotFound to='/dashboard/equipments' />
                    :
                    <div className="space-y-6">
                        <BackBar to='/dashboard/equipments' id={equipment.serial_number} />

                        <div className="card bg-base-100 border-base-300 overflow-hidden border shadow-sm">
                            <div className="from-primary/10 to-base-100 bg-gradient-to-br p-6">
                                <div className="flex flex-wrap items-start gap-5">
                                    <div className="bg-base-100 border-base-300 grid h-20 w-20 shrink-0 place-items-center rounded-2xl border shadow-inner">
                                        <svg className="text-primary h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <rect x="3" y="5" width="18" height="14" rx="2" />
                                            <path d="M7 5V3M17 5V3M3 10h18M8 14h3M13 14h3" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-base-content/60 text-xs uppercase tracking-wider">Medical device</div>
                                        <h2 className="text-2xl font-bold">{equipment.name}</h2>
                                        <div className="text-base-content/70 mt-1 text-sm">Model V0-12</div>
                                        <div className="mt-3 flex flex-wrap items-center gap-2">
                                            <span className="badge badge-ghost badge-sm">Active</span>
                                            <span className="badge badge-ghost badge-sm font-mono">SN {equipment.serial_number}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
                            <div className="card bg-base-100 border-base-300 border shadow-sm lg:col-span-3">
                                <div className="card-body p-5">
                                    <h3 className="text-base font-semibold">Deployment history</h3>
                                    <p className="text-base-content/60 text-xs">Where this unit has been installed.</p>
                                    {/* <RelatedList
                title=""
                items={eqInstalls.map((i) => ({ id: i.id, primary: hospitals.find((h) => h.id === i.hospitalId)?.name ?? "—", secondary: `${i.when} · ${i.status}` }))}
                onOpen={(rid) => onOpen({ entity: "installations", id: rid })}
                /> */}
                                </div>
                            </div>
                            <div className="card bg-base-100 border-base-300 border shadow-sm lg:col-span-2">
                                <div className="card-body p-5">
                                    <h3 className="text-base font-semibold">Service log</h3>
                                    <ol className="border-base-300 mt-3 space-y-4 border-l pl-4">
                                        {/* {eqServices.length === 0 && <li className="text-base-content/50 text-sm">No service history yet.</li>}
                {eqServices.map((s) => (
                    <li key={s.id} className="relative">
                    <span className="bg-warning absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-base-100" />
                    <button className="hover:underline text-left" onClick={() => onOpen({ entity: "services", id: s.id })}>
                        <div className="text-sm font-medium">{s.desc}</div>
                        <div className="text-base-content/60 text-xs">{s.when} · {users.find((u) => u.id === s.userId)?.name}</div>
                    </button>
                    </li>
                ))} */}
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
            }
        </>
    );
}
