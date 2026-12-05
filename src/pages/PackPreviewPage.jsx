import React, { useState, useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { UI_PACKS_META, loadPackDesigns } from "../data/packsRegistry";
import PreviewLayout from "../components/layout/PreviewLayout";
import ComponentsPreviewSandbox from "../components/sandbox/ComponentsPreviewSandbox";

export default function PackPreviewPage() {
  const { slug } = useParams();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const pack = UI_PACKS_META.find((p) => p.slug === slug);

  useEffect(() => {
    if (!pack) return;
    let active = true;
    setLoading(true);
    window.scrollTo(0, 0);

    loadPackDesigns(pack.slug)
      .then((loaded) => {
        if (active) {
          setDesigns(loaded);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load pack designs:", err);
        if (active) {
          setDesigns([]);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [pack]);

  if (!pack) {
    return <Navigate to="/navbars" replace />;
  }

  return (
    <PreviewLayout pack={pack} designs={designs}>
      {loading ? (
        <div className="space-y-8">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-[460px] rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] animate-pulse p-6">
              <div className="h-6 w-48 rounded bg-[#E4E2DF] mb-4" />
              <div className="h-[360px] w-full rounded-xl bg-[#D5D1C9]" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-12 w-full">
          {designs.map(({ id, title, Component }, index) => (
            <section key={id} id={id} className="scroll-mt-24">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-3">
                  <span className="rounded bg-[#1A1A1A] px-2 py-0.5 font-mono text-xs font-bold text-[#F98B1D]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2 className="text-sm font-bold text-[#1A1A1A] sm:text-base">
                    {title}
                  </h2>
                </div>

                <span className="rounded-lg border border-emerald-700/25 bg-emerald-600/12 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-900">
                  LIVE PREVIEW
                </span>
              </div>

              <ComponentsPreviewSandbox title={id.replace("-", "_")}>
                <Component />
              </ComponentsPreviewSandbox>
            </section>
          ))}
        </div>
      )}
    </PreviewLayout>
  );
}
