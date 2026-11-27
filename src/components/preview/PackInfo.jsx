import {
  HiCheckCircle,
  HiCube,
  HiArrowTopRightOnSquare,
} from "react-icons/hi2";

export default function PackInfo({
  title,
  description,
  price,
  originalPrice,
  features = [],
  checkoutUrl,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-5 sm:flex-row">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-center gap-2">
            <HiCube className="h-5 w-5 text-blue-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              UI Design Pack
            </span>
          </div>

          <h2 className="text-xl font-bold text-slate-900">{title}</h2>

          {description && (
            <p className="mt-2 max-w-xl text-sm leading-tight text-slate-500">
              {description}
            </p>
          )}

          {features.length > 0 && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-slate-600">
                  <HiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 sm:min-w-40 sm:items-end">
          <div>
            {originalPrice && (
              <p className="text-right text-sm text-slate-400 line-through">
                {originalPrice}
              </p>
            )}

            {price && (
              <p className="text-2xl font-bold text-slate-950">{price}</p>
            )}
          </div>

          {checkoutUrl && (
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto">
              Purchase Pack
              <HiArrowTopRightOnSquare className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
