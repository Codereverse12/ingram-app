import Equipments from '../../components/equipments/Equipments';

export default function EquipmentsPage() {
    return (
        <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold">Equipments</h2>
                    <p className="text-base-content/60 text-sm">All medical equipment tracked.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="btn btn-primary btn-sm">+ Add equipment</button>
                </div>
            </div>
            <Equipments />
        </div>
    );
}
