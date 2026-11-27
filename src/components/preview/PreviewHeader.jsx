import { HiArrowLeft, HiArrowTopRightOnSquare, HiShare } from "react-icons/hi2";

export default function PreviewHeader({
  title,
  description,
  category,
  backUrl = "https://syncxel.vercel.app/-ui-packs",
  onShare,
  onBuy,
}) {
  return (
    <header className="mb-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <a
          href={backUrl}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600">
          <HiArrowLeft className="h-4 w-4" />
          Back to SyncXel
        </a>

        <div className="flex items-center gap-2">
          {onShare && (
            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              <HiShare className="h-4 w-4" />
              Share
            </button>
          )}

          {onBuy && (
            <button
              type="button"
              onClick={onBuy}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
              Get this pack
              <HiArrowTopRightOnSquare className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {category && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          {category}
        </p>
      )}

      <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h1>

      {description && (
        <p className="mt-3 max-w-2xl text-base leading-tight text-slate-500">
          {description}
        </p>
      )}
    </header>
  );
}
