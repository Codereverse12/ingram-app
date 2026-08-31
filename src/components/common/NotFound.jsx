import { Link } from "react-router-dom";

export default function NotFound({ to }) {
    return (
        <div className="card bg-base-100 border-base-300 border p-8 text-center shadow-sm">
            <p className="text-base-content/60">Record not found.</p>
            <div className="mt-3">
                <Link to={to} className="btn btn-sm">Go back</Link>
            </div>
        </div>
    );
}