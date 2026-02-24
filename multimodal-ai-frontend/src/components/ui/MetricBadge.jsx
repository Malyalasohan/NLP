import clsx from 'clsx';

export default function MetricBadge({ score, label }) {
    const getVariant = (value) => {
        if (value >= 0.4) return 'metric-badge-high';
        if (value >= 0.2) return 'metric-badge-medium';
        return 'metric-badge-low';
    };

    return (
        <div className={clsx('metric-badge inline-flex items-center gap-2', getVariant(score))}>
            <span className="font-bold">{label}</span>
            <span>{score.toFixed(3)}</span>
        </div>
    );
}
