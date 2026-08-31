import { Link } from "react-router-dom";

export default function BackBar({ to, id }) {
    return (
        <div className="flex items-center justify-between">
            <Link className="btn btn-ghost btn-sm gap-1" to={to}>← Back</Link>
            <span className="text-base-content/50 font-mono text-xs">{id}</span>
        </div>
    );
}