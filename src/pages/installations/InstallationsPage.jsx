import Installations from '../../components/installations/Installations';

export default function InstallationsPage() {
    return (
        <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold">Installations</h2>
                    <p className="text-base-content/60 text-sm">Every equipment installation, past and upcoming.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="btn btn-primary btn-sm">+ New installation</button>
                </div>
            </div>
            <Installations />
        </div>
    );
}
