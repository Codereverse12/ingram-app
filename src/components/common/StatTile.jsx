export default function StatTile({ label, value, hint, tone = "neutral" }) {
    const toneCls = {
        neutral: "",
        primary: "text-primary",
        success: "text-success",
        warning: "text-warning",
    }[tone];

    return (
        <div className="bg-base-200/60 rounded-xl p-4">
            <div className="text-base-content/60 text-xs uppercase tracking-wider">{label}</div>
            <div className={`mt-1 text-2xl font-bold ${toneCls}`}>{value}</div>
            {hint && <div className="text-base-content/50 mt-1 text-xs">{hint}</div>}
        </div>
    );
}