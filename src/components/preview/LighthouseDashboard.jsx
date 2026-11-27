import {
  HiBolt,
  HiEye,
  HiShieldCheck,
  HiMagnifyingGlass,
} from "react-icons/hi2";

const metrics = [
  {
    key: "performance",
    label: "Performance",
    icon: HiBolt,
  },
  {
    key: "accessibility",
    label: "Accessibility",
    icon: HiEye,
  },
  {
    key: "bestPractices",
    label: "Best Practices",
    icon: HiShieldCheck,
  },
  {
    key: "seo",
    label: "SEO",
    icon: HiMagnifyingGlass,
  },
];

function getScoreColor(score) {
  if (score >= 90) return "text-emerald-600";
  if (score >= 50) return "text-amber-500";
  return "text-red-500";
}

function getBarColor(score) {
  if (score >= 90) return "bg-emerald-500";
  if (score >= 50) return "bg-amber-400";
  return "bg-red-500";
}

export default function LighthouseDashboard({
  scores = {},
  title = "Lighthouse Report",
}) {
  const hasScores = metrics.some(
    (metric) => typeof scores[metric.key] === "number",
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Website quality metrics measured with Google Lighthouse.
        </p>
      </div>

      {!hasScores ? (
        <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
          Lighthouse scores are not available yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {metrics.map(({ key, label, icon: Icon }) => {
            const score = scores[key];

            if (typeof score !== "number") return null;

            const safeScore = Math.min(100, Math.max(0, score));

            return (
              <div key={key}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">
                      {label}
                    </span>
                  </div>

                  <span
                    className={`text-lg font-bold tabular-nums ${getScoreColor(safeScore)}`}>
                    {safeScore}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all ${getBarColor(safeScore)}`}
                    style={{ width: `${safeScore}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
