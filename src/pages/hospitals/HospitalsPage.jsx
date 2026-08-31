import Hospitals from '../../components/hospitals/Hospitals';

export default function HospitalsPage() {
    return (
        <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold">Hospitals</h2>
                    <p className="text-base-content/60 text-sm">Partner hospitals we install and service equipment at.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="btn btn-primary btn-sm">+ Add hospital</button>
                </div>
            </div>
            <Hospitals />
        </div>
    );
}
