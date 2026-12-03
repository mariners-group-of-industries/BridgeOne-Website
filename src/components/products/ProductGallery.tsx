"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Maximize2, X } from "@/components/ui/glyphs";
import type { ProductScreenshot } from "@/data/productsData";
import { Modal } from "@/components/ui/modal";

interface ProductGalleryProps {
  productName: string;
  domainLabel: string;
  liveUrl: string;
  accentHex: string;
  screenshots: ProductScreenshot[];
  authNote?: string;
}

export function ProductGallery({
  productName,
  domainLabel,
  liveUrl,
  accentHex,
  screenshots,
  authNote,
}: ProductGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const activeShot = screenshots[selectedIdx] ?? screenshots[0];

  return (
    <div className="space-y-5">
      {authNote && (
        <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-700">
          {authNote}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-window)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-700"
            >
              <span>{domainLabel}</span>
              <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>Full Resolution</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={`Open full-resolution preview of ${productName} — ${activeShot.label}`}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-slate-100 cursor-zoom-in"
        >
          <Image
            src={activeShot.src}
            alt={activeShot.alt}
            fill
            loading="eager"
            quality={85}
            sizes="(max-width: 1024px) 100vw, 900px"
            className={activeShot.kind === "mobile" ? "object-contain p-4" : "object-cover object-top"}
          />
        </button>
      </div>

      {screenshots.length > 1 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label={`${productName} interface views`}>
          {screenshots.map((shot, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Inspect ${productName} ${shot.label} view`}
                onClick={() => setSelectedIdx(idx)}
                className={`overflow-hidden rounded-xl border bg-white p-2 text-left transition-all cursor-pointer ${active
                    ? "border-blue-600 ring-2 ring-blue-600/20"
                    : "border-slate-200 hover:border-slate-300"
                  }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    loading="eager"
                    sizes="220px"
                    className={shot.kind === "mobile" ? "object-contain p-1" : "object-cover object-top"}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-medium text-slate-800">{shot.label}</span>
                  {active && (
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: accentHex }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        label={`${productName} — ${activeShot.label}`}
        className="max-w-5xl"
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <div className="text-sm font-semibold text-slate-900">{productName}</div>
              <div className="text-xs text-slate-500">{activeShot.label}</div>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close full resolution preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex max-h-[80vh] items-center justify-center bg-slate-100 p-4">
            <Image
              src={activeShot.src}
              alt={activeShot.alt}
              width={activeShot.width}
              height={activeShot.height}
              quality={85}
              className="max-h-[74vh] w-auto rounded-lg object-contain shadow-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
