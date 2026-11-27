import { HiCheck } from "react-icons/hi2";

export default function DesignGallery({
  designs = [],
  activeDesign,
  onSelect,
}) {
  if (!designs.length) return null;

  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Design Variations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose a design to preview.
          </p>
        </div>

        <span className="text-xs font-medium text-slate-500">
          {designs.length} Designs
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {designs.map((design, index) => {
          const id = design.id ?? index;
          const isActive = activeDesign === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect?.(design, index)}
              aria-pressed={isActive}
              className={`relative rounded-xl border p-4 text-left transition-all ${
                isActive
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/20"
                  : "border-slate-200 bg-white hover:border-slate-400"
              }`}>
              <div className="mb-3 flex items-center justify-between">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                {isActive && <HiCheck className="h-5 w-5 text-blue-600" />}
              </div>

              <p className="text-sm font-semibold text-slate-800">
                {design.title || `Design ${String(index + 1).padStart(2, "0")}`}
              </p>

              {design.description && (
                <p className="mt-1 line-clamp-2 text-xs text-slate-500 leading-tight">
                  {design.description}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
