"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Loader2,
  MapPin,
  Printer,
  X,
} from "lucide-react";
import type {
  OpenPhotoItem,
  WrapbookCoverConfig,
  WrapbookMemoryArtifact,
  WrapbookPage,
} from "@/lib/open-scrapbook-types";

interface PrintBookletModalProps {
  open: boolean;
  onClose: () => void;
  tripTitle: string;
  authorName: string;
  totalDistanceKm: number;
  accentHex: string;
  cover: WrapbookCoverConfig;
  pages: WrapbookPage[];
  photos: OpenPhotoItem[];
  photoMap: Map<string, OpenPhotoItem>;
  onQuickPrintCurrent: () => void;
}

type PaperPreset = "a5" | "a4" | "square";

function escHtml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderArtifactHtml(art: WrapbookMemoryArtifact, fallbackAccent: string): string {
  const accent = escHtml(art.accentColor || fallbackAccent);
  const rot = art.rotation || 0;

  if (art.kind === "postmark") {
    return `
      <div class="ks-chip" style="transform:rotate(${rot}deg)">
        <div class="ks-postmark" style="border-color:${accent};color:${accent}">
          <div class="ks-postmark-inner" style="border-color:${accent}"></div>
          <div class="ks-pm-top">VIETNAM POST</div>
          <div class="ks-pm-main">${escHtml(art.stampText || art.location || "NAM DU")}</div>
          <div class="ks-pm-date">${escHtml(art.date || "")}</div>
        </div>
      </div>`;
  }

  if (art.kind === "receipt") {
    const items = (art.items && art.items.length > 0 ? art.items : [{ name: "Cà phê", price: "35.000đ" }])
      .slice(0, 5)
      .map(
        (it) =>
          `<div class="ks-row"><span>${escHtml(it.name)}</span><strong>${escHtml(it.price)}</strong></div>`
      )
      .join("");
    return `
      <div class="ks-chip" style="transform:rotate(${rot}deg)">
        <div class="ks-receipt">
          <div class="ks-rec-head">${escHtml(art.shopName || "HÓA ĐƠN")}</div>
          ${items}
          <div class="ks-rec-total"><span>TỔNG</span><strong style="color:${accent}">${escHtml(art.total || "")}</strong></div>
          ${art.note ? `<div class="ks-rec-note">“${escHtml(art.note)}”</div>` : ""}
        </div>
      </div>`;
  }

  const label = art.kind === "ferry" ? "TÀU CAO TỐC" : "BOARDING PASS";
  return `
    <div class="ks-chip" style="transform:rotate(${rot}deg)">
      <div class="ks-ticket">
        <div class="ks-tk-head" style="background:${accent}">
          <span>${escHtml(art.carrier || label)}</span>
          <span>${escHtml(art.vesselName || "")}</span>
        </div>
        <div class="ks-tk-body">
          <div>
            <div class="ks-tk-code">${escHtml((art.fromCode || "RKG").toUpperCase())}</div>
            <div class="ks-tk-city">${escHtml(art.fromCity || "")}</div>
          </div>
          <div class="ks-tk-mid">➔<br/><span>${escHtml(art.departureTime || "")}</span></div>
          <div style="text-align:right">
            <div class="ks-tk-code">${escHtml((art.toCode || "NDU").toUpperCase())}</div>
            <div class="ks-tk-city">${escHtml(art.toCity || "")}</div>
          </div>
        </div>
        <div class="ks-tk-foot">
          <span>NGÀY: <strong>${escHtml(art.date || "")}</strong></span>
          <span>GHẾ: <strong>${escHtml(art.seat || "")}</strong></span>
        </div>
      </div>
    </div>`;
}

function buildGpsSvg(
  gpsPoints: Array<{ lat: number; lng: number; label: string; date?: string }>,
  accentHex: string
): string {
  if (gpsPoints.length === 0) return "";
  const lats = gpsPoints.map((p) => p.lat);
  const lngs = gpsPoints.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const padLat = Math.max(0.015, (maxLat - minLat) * 0.18);
  const padLng = Math.max(0.015, (maxLng - minLng) * 0.18);

  const w = 560;
  const h = 320;
  const project = (lat: number, lng: number) => {
    const x =
      36 + ((lng - (minLng - padLng)) / Math.max(0.0001, maxLng - minLng + padLng * 2)) * (w - 72);
    const y =
      h -
      36 -
      ((lat - (minLat - padLat)) / Math.max(0.0001, maxLat - minLat + padLat * 2)) * (h - 72);
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  };

  const pts = gpsPoints.map((p, idx) => ({ ...p, ...project(p.lat, p.lng), idx: idx + 1 }));
  const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");

  const gridLines = [0.2, 0.4, 0.6, 0.8]
    .map(
      (f) => `
      <line x1="20" y1="${(h * f).toFixed(0)}" x2="${w - 20}" y2="${(h * f).toFixed(0)}" stroke="#E6DEC8" stroke-width="1" stroke-dasharray="3 4"/>
      <line x1="${(w * f).toFixed(0)}" y1="20" x2="${(w * f).toFixed(0)}" y2="${h - 20}" stroke="#E6DEC8" stroke-width="1" stroke-dasharray="3 4"/>`
    )
    .join("");

  const markers = pts
    .map(
      (p) => `
      <circle cx="${p.x}" cy="${p.y}" r="9" fill="${escHtml(accentHex)}" stroke="#FAF6EE" stroke-width="2.5"/>
      <text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF" font-family="ui-monospace, monospace">${p.idx}</text>`
    )
    .join("");

  return `
    <svg viewBox="0 0 ${w} ${h}" width="100%" style="border:1px solid #E3D9C9;border-radius:10px;background:#F7F2E8;display:block">
      ${gridLines}
      ${
        pts.length > 1
          ? `<polyline points="${polyline}" fill="none" stroke="${escHtml(accentHex)}" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>`
          : ""
      }
      ${markers}
    </svg>`;
}

export function PrintBookletModal({
  open,
  onClose,
  tripTitle,
  authorName,
  totalDistanceKm,
  accentHex,
  cover,
  pages,
  photos,
  photoMap,
  onQuickPrintCurrent,
}: PrintBookletModalProps) {
  const [paperPreset, setPaperPreset] = useState<PaperPreset>("a5");
  const [includeCover, setIncludeCover] = useState(true);
  const [includeToc, setIncludeToc] = useState(true);
  const [includeGpsMap, setIncludeGpsMap] = useState(true);
  const [bindingGutter, setBindingGutter] = useState(true);
  const [preparing, setPreparing] = useState(false);

  const gpsStops = useMemo(() => {
    const out: Array<{ lat: number; lng: number; label: string; date?: string }> = [];
    for (const ph of photos) {
      if (ph.lat === null || ph.lng === null) continue;
      // Merge stops within ~150m to keep the printed map crisp
      const tooClose = out.some(
        (s) => Math.hypot((s.lat - ph.lat!) * 111_320, (s.lng - ph.lng!) * 111_320) < 150
      );
      if (tooClose) continue;
      out.push({
        lat: ph.lat,
        lng: ph.lng,
        label: ph.caption?.trim() || `Điểm dừng ${out.length + 1}`,
      });
      if (out.length >= 16) break;
    }
    return out;
  }, [photos]);

  if (!open) return null;

  const pageSizeCss =
    paperPreset === "a4"
      ? "210mm 297mm"
      : paperPreset === "square"
      ? "200mm 200mm"
      : "148mm 210mm";

  const handleGeneratePrintBooklet = async () => {
    setPreparing(true);
    try {
      const coverPhoto =
        (cover.coverPhotoId && photoMap.get(cover.coverPhotoId)) || photos[0] || null;

      let sheetIndex = 0;
      const gutterClass = () => {
        sheetIndex += 1;
        if (!bindingGutter) return "sheet-even-margin";
        // Odd sheet = right-hand page (gutter on LEFT); Even sheet = left-hand page (gutter on RIGHT)
        return sheetIndex % 2 === 1 ? "sheet-odd-gutter" : "sheet-even-gutter";
      };

      const sections: string[] = [];

      // 1. Cover page
      if (includeCover) {
        const cls = gutterClass();
        const coverDisplayTitle = cover.customTitle?.trim() || tripTitle;
        const coverBadge =
          cover.badgeText !== undefined
            ? cover.badgeText.trim()
            : "WANDERLOG · WRAPBOOK EDITION";
        const coverInk = cover.foilColor || "#FAF6EE";
        const coverFocal =
          cover.photoFocal === "top"
            ? "center top"
            : cover.photoFocal === "bottom"
            ? "center bottom"
            : "center center";
        const showCoverImg = Boolean(coverPhoto) && cover.layout !== "minimal" && cover.layout !== "monolith";
        const photoRadius =
          cover.layout === "arch" ? "999px 999px 8px 8px" : "6px";
        sections.push(`
          <section class="book-sheet cover-sheet ${cls}" style="background:${escHtml(cover.color || "#2E3A33")};color:${escHtml(coverInk)}">
            <div class="cover-inner">
              ${coverBadge ? `<div class="cover-eyebrow">${escHtml(coverBadge)}</div>` : ""}
              ${
                showCoverImg && coverPhoto
                  ? `<div class="cover-photo-wrap" style="border-radius:${photoRadius}"><img src="${escHtml(coverPhoto.imageUrl)}" crossorigin="anonymous" alt="${escHtml(coverDisplayTitle)}" style="object-position:${coverFocal}" /></div>`
                  : ""
              }
              <h1 class="cover-title">${escHtml(coverDisplayTitle)}</h1>
              ${cover.subtitle ? `<p class="cover-sub">${escHtml(cover.subtitle)}</p>` : ""}
              <div class="cover-foot">
                <span>${escHtml(authorName || "WanderLog")}</span>
                <span>${pages.length} TRANG · ${photos.length} KHOẢNH KHẮC</span>
              </div>
            </div>
          </section>`);
      }

      // 2. Table of Contents page
      if (includeToc) {
        const cls = gutterClass();
        const tocRows = pages
          .map((pg, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const cleanTitle =
              pg.title && !/^(trang|page)\s*\d+$/i.test(pg.title.trim())
                ? pg.title.trim()
                : `Khoảnh khắc trang ${num}`;
            const meta = [pg.location, pg.date].filter(Boolean).join(" · ");
            return `
              <div class="toc-row">
                <div class="toc-left">
                  <span class="toc-num" style="color:${escHtml(accentHex)}">${num}</span>
                  <div>
                    <div class="toc-title">${escHtml(cleanTitle)}</div>
                    ${meta ? `<div class="toc-meta">${escHtml(meta)}</div>` : ""}
                  </div>
                </div>
                <span class="toc-dots"></span>
                <span class="toc-pg">${num}</span>
              </div>`;
          })
          .join("");

        sections.push(`
          <section class="book-sheet ${cls}" style="background:#FAF6EE">
            <div class="sheet-top">
              <span>MỤC LỤC HÀNH TRÌNH</span>
              <span>${escHtml(tripTitle.toUpperCase())}</span>
            </div>
            <h2 class="toc-heading">Mục lục cuốn sổ</h2>
            <div class="toc-list">${tocRows}</div>
            <div class="sheet-foot">
              <span>${photos.length} ảnh · ${totalDistanceKm > 0 ? `${totalDistanceKm.toFixed(1)} km` : "Nhật ký lưu niệm"}</span>
              <span>WANDERLOG PRINT EDITION</span>
            </div>
          </section>`);
      }

      // 3. Content pages
      pages.forEach((pg, idx) => {
        const cls = gutterClass();
        const num = String(idx + 1).padStart(2, "0");
        const totalStr = String(pages.length).padStart(2, "0");
        const bg = pg.paperBg || "#FAF6EE";
        const isContain = pg.extras?.photoFit === "contain";
        const pagePhotos = (pg.photoIds || [])
          .map((id) => photoMap.get(id))
          .filter((p): p is OpenPhotoItem => Boolean(p));

        const gridClass =
          pagePhotos.length <= 1
            ? "grid-1"
            : pagePhotos.length === 2
            ? "grid-2"
            : pagePhotos.length === 3
            ? "grid-3"
            : "grid-4";

        const photoCards = pagePhotos
          .map((ph) => {
            const focal = pg.photoFocals?.[ph.photoId] || "center";
            const objPos =
              focal === "top" ? "50% 18%" : focal === "bottom" ? "50% 82%" : "50% 50%";
            const tf = pg.photoTransforms?.[ph.photoId];
            const transformCss =
              tf && (tf.scale !== 1 || tf.offsetX !== 0 || tf.offsetY !== 0)
                ? `;transform:scale(${tf.scale}) translate(${tf.offsetX}%,${tf.offsetY}%);transform-origin:center center`
                : "";
            const validCap =
              ph.caption &&
              !/^(0[1-9]\s*·\s*(KHOẢNH KHẮC|GÓC NHÌN|DƯ ÂM)|FIG\s*\d+(?:\.[A-Z])?)$/i.test(
                ph.caption.trim()
              )
                ? ph.caption.trim()
                : "";
            return `
              <figure class="p-fig">
                <div class="p-img-box ${isContain ? "is-contain" : ""}">
                  <img src="${escHtml(ph.imageUrl)}" crossorigin="anonymous" style="object-position:${objPos}${transformCss}" alt="${escHtml(validCap || pg.title)}" />
                </div>
                ${validCap ? `<figcaption class="p-cap">${escHtml(validCap)}</figcaption>` : ""}
              </figure>`;
          })
          .join("");

        const artifactsHtml =
          pg.artifacts && pg.artifacts.length > 0
            ? `<div class="ks-bar">${pg.artifacts
                .map((a) => renderArtifactHtml(a, accentHex))
                .join("")}</div>`
            : "";

        const cleanTitle =
          pg.title && !/^(trang|page)\s*\d+$/i.test(pg.title.trim()) ? pg.title.trim() : "";
        const cleanStory =
          pg.story && !pg.story.startsWith("Bấm trực tiếp") ? pg.story.trim() : "";

        sections.push(`
          <section class="book-sheet ${cls}" style="background:${escHtml(bg)}">
            <div class="sheet-top">
              <span>${escHtml(pg.extras?.chapter || `${tripTitle.toUpperCase()} · TRANG ${num}`)}</span>
              <span>TRANG ${num} / ${totalStr}</span>
            </div>
            <div class="page-head">
              ${cleanTitle ? `<h2 class="page-title">${escHtml(cleanTitle)}</h2>` : ""}
              ${cleanStory ? `<p class="page-story">${escHtml(cleanStory)}</p>` : ""}
            </div>
            <div class="photo-grid ${gridClass}">${photoCards}</div>
            ${artifactsHtml}
            <div class="sheet-foot">
              <span>${escHtml(pg.extras?.gpsText || pg.location || "")}</span>
              <span>${escHtml(pg.date || "")} · ${num}</span>
            </div>
          </section>`);
      });

      // 4. Final GPS Route Map page
      if (includeGpsMap && gpsStops.length > 0) {
        const cls = gutterClass();
        const svg = buildGpsSvg(gpsStops, accentHex);
        const legendRows = gpsStops
          .map(
            (s, i) => `
            <div class="gps-item">
              <span class="gps-badge" style="background:${escHtml(accentHex)}">${i + 1}</span>
              <span class="gps-label">${escHtml(s.label)}</span>
              <span class="gps-coord">${s.lat.toFixed(4)}°N, ${s.lng.toFixed(4)}°E</span>
            </div>`
          )
          .join("");

        sections.push(`
          <section class="book-sheet ${cls}" style="background:#FAF6EE">
            <div class="sheet-top">
              <span>BẢN ĐỒ LỘ TRÌNH GPS</span>
              <span>${gpsStops.length} ĐIỂM DỪNG${totalDistanceKm > 0 ? ` · ${totalDistanceKm.toFixed(1)} KM` : ""}</span>
            </div>
            <h2 class="toc-heading">Dấu chân hành trình</h2>
            <div style="margin:6mm 0">${svg}</div>
            <div class="gps-legend">${legendRows}</div>
            <div class="sheet-foot">
              <span>${escHtml(tripTitle)}</span>
              <span>KẾT THÚC CUỐN SỔ</span>
            </div>
          </section>`);
      }

      const htmlDoc = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>${escHtml(tripTitle)} — Print-Ready Booklet</title>
<style>
  @page {
    size: ${pageSizeCss};
    margin: 0;
  }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  html, body { margin: 0; padding: 0; background: #FAF6EE; color: #1F1B18; font-family: Georgia, "Times New Roman", serif; }
  .book-sheet {
    position: relative;
    width: ${paperPreset === "a4" ? "210mm" : paperPreset === "square" ? "200mm" : "148mm"};
    height: ${paperPreset === "a4" ? "297mm" : paperPreset === "square" ? "200mm" : "210mm"};
    display: flex;
    flex-direction: column;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .book-sheet:last-child { page-break-after: auto; break-after: auto; }
  .sheet-even-margin { padding: 12mm 12mm 11mm 12mm; }
  .sheet-odd-gutter  { padding: 12mm 11mm 11mm 20mm; }
  .sheet-even-gutter { padding: 12mm 20mm 11mm 11mm; }

  .cover-sheet { color: #FAF6EE; justify-content: center; }
  .cover-inner { display: flex; flex-direction: column; height: 100%; justify-content: space-between; text-align: center; }
  .cover-eyebrow { font-family: ui-monospace, monospace; font-size: 8pt; letter-spacing: 0.24em; opacity: 0.8; }
  .cover-photo-wrap { margin: 6mm auto; width: 78%; aspect-ratio: 4/5; overflow: hidden; border: 3px solid rgba(255,255,255,0.28); border-radius: 4px; background: rgba(0,0,0,0.2); }
  .cover-photo-wrap img { width: 100%; height: 100%; object-fit: cover; }
  .cover-title { font-size: 24pt; font-style: italic; margin: 2mm 0 1mm; line-height: 1.15; }
  .cover-sub { font-size: 10.5pt; opacity: 0.88; margin: 0 auto 4mm; max-width: 85%; }
  .cover-foot { display: flex; justify-content: space-between; border-top: 1px solid rgba(255,255,255,0.22); padding-top: 3mm; font-family: ui-monospace, monospace; font-size: 7.5pt; letter-spacing: 0.14em; opacity: 0.85; }

  .sheet-top, .sheet-foot {
    display: flex; justify-content: space-between; align-items: center;
    font-family: ui-monospace, monospace; font-size: 7pt; letter-spacing: 0.14em;
    color: #7D6D62; text-transform: uppercase; flex-shrink: 0;
  }
  .sheet-top { border-bottom: 0.5pt solid #DED5C8; padding-bottom: 2.5mm; margin-bottom: 4mm; }
  .sheet-foot { border-top: 0.5pt solid #DED5C8; padding-top: 2.5mm; margin-top: auto; }

  .toc-heading { font-size: 17pt; font-style: italic; margin: 0 0 4mm; color: #1F1B18; }
  .toc-list { display: flex; flex-direction: column; gap: 2mm; flex: 1; overflow: hidden; }
  .toc-row { display: flex; align-items: baseline; gap: 2mm; font-size: 8.5pt; }
  .toc-left { display: flex; align-items: baseline; gap: 2.5mm; min-width: 0; }
  .toc-num { font-family: ui-monospace, monospace; font-weight: 700; font-size: 8pt; }
  .toc-title { font-weight: 600; color: #1F1B18; }
  .toc-meta { font-family: ui-monospace, monospace; font-size: 6.5pt; color: #8A7A6E; }
  .toc-dots { flex: 1; border-bottom: 1px dotted #CBBFAC; margin: 0 2mm; }
  .toc-pg { font-family: ui-monospace, monospace; font-size: 8pt; font-weight: 600; color: #56423D; }

  .page-head { margin-bottom: 3.5mm; flex-shrink: 0; }
  .page-title { font-size: 15pt; font-style: italic; margin: 0 0 1.5mm; line-height: 1.2; color: #1F1B18; }
  .page-story { font-size: 8.8pt; line-height: 1.55; margin: 0; color: #4A3E36; font-family: -apple-system, BlinkMacSystemFont, sans-serif; }

  .photo-grid { display: grid; gap: 3mm; flex: 1; min-height: 0; align-content: center; }
  .grid-1 { grid-template-columns: 1fr; }
  .grid-2 { grid-template-columns: 1fr 1fr; }
  .grid-3 { grid-template-columns: 1fr 1fr 1fr; }
  .grid-4 { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; }
  .p-fig { margin: 0; display: flex; flex-direction: column; min-height: 0; }
  .p-img-box { width: 100%; flex: 1; min-height: 0; aspect-ratio: 3/4; overflow: hidden; border-radius: 2px; background: #EFE9DF; }
  .grid-1 .p-img-box { aspect-ratio: 4/3; max-height: 112mm; }
  .grid-4 .p-img-box { aspect-ratio: 1/1; max-height: 54mm; }
  .p-img-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .p-img-box.is-contain img { object-fit: contain; }
  .p-cap { margin-top: 1.5mm; font-family: ui-monospace, monospace; font-size: 6.8pt; color: #6E5F54; text-transform: uppercase; letter-spacing: 0.08em; }

  .ks-bar { display: flex; flex-wrap: wrap; gap: 3mm; justify-content: flex-end; margin: 2.5mm 0 1mm; flex-shrink: 0; }
  .ks-chip { display: inline-block; }
  .ks-ticket { width: 52mm; border: 0.6pt solid #D9CEBE; border-radius: 4px; background: #FFFDF9; overflow: hidden; font-family: ui-monospace, monospace; }
  .ks-tk-head { display: flex; justify-content: space-between; color: #fff; font-size: 6pt; font-weight: 700; padding: 1.2mm 2.2mm; letter-spacing: 0.1em; }
  .ks-tk-body { display: flex; justify-content: space-between; align-items: center; padding: 2mm 2.2mm; }
  .ks-tk-code { font-size: 10pt; font-weight: 700; }
  .ks-tk-city { font-size: 6pt; color: #7A6B60; }
  .ks-tk-mid { text-align: center; font-size: 7pt; color: #6E5F54; }
  .ks-tk-foot { display: flex; justify-content: space-between; border-top: 0.5pt dashed #D6C9B8; padding: 1.2mm 2.2mm; font-size: 6pt; color: #6E5F54; }

  .ks-receipt { width: 44mm; border: 0.6pt solid #E2D9CB; background: #FFFDF8; padding: 2mm 2.5mm; font-family: ui-monospace, monospace; font-size: 6.5pt; }
  .ks-rec-head { text-align: center; font-weight: 700; border-bottom: 0.5pt dashed #CBBFA9; padding-bottom: 1mm; margin-bottom: 1.2mm; }
  .ks-row { display: flex; justify-content: space-between; margin-bottom: 0.8mm; }
  .ks-rec-total { display: flex; justify-content: space-between; border-top: 0.5pt dashed #CBBFA9; padding-top: 1mm; margin-top: 1mm; font-weight: 700; }
  .ks-rec-note { text-align: center; font-style: italic; font-family: Georgia, serif; margin-top: 1mm; color: #6E5C4E; }

  .ks-postmark { position: relative; width: 22mm; height: 22mm; border-radius: 50%; border: 1.5pt solid; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: rgba(250,246,238,0.85); }
  .ks-postmark-inner { position: absolute; inset: 1.2mm; border-radius: 50%; border: 0.6pt dashed; opacity: 0.7; }
  .ks-pm-top { font-family: ui-monospace, monospace; font-size: 4.5pt; font-weight: 700; letter-spacing: 0.14em; }
  .ks-pm-main { font-size: 7pt; font-weight: 700; margin: 0.6mm 0; }
  .ks-pm-date { font-family: ui-monospace, monospace; font-size: 5pt; }

  .gps-legend { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm 4mm; font-family: -apple-system, sans-serif; font-size: 7.5pt; }
  .gps-item { display: flex; align-items: center; gap: 2mm; border-bottom: 0.4pt solid #EAE2D5; padding-bottom: 1mm; }
  .gps-badge { width: 4.2mm; height: 4.2mm; border-radius: 50%; color: #fff; font-family: ui-monospace, monospace; font-size: 6.5pt; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .gps-label { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
  .gps-coord { font-family: ui-monospace, monospace; font-size: 6pt; color: #7D6D62; }
</style>
</head>
<body>
${sections.join("\n")}
</body>
</html>`;

      // Render inside hidden iframe so popup blockers never interfere
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);

      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) {
        document.body.removeChild(iframe);
        return;
      }
      doc.open();
      doc.write(htmlDoc);
      doc.close();

      // Wait for images inside iframe to settle (max 6s)
      await new Promise<void>((resolve) => {
        const imgs = Array.from(doc.querySelectorAll("img"));
        if (imgs.length === 0) {
          resolve();
          return;
        }
        let done = 0;
        const finish = () => {
          done += 1;
          if (done >= imgs.length) resolve();
        };
        imgs.forEach((img) => {
          if (img.complete) {
            finish();
          } else {
            img.onload = finish;
            img.onerror = finish;
          }
        });
        setTimeout(resolve, 6000);
      });

      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 2000);
    } finally {
      setPreparing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[900] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[500px] overflow-hidden rounded-3xl border border-black/10 bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-5 py-4">
          <div>
            <p
              className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: accentHex }}
            >
              PRINT-READY BOOKLET
            </p>
            <h3 className="mt-0.5 font-editorial text-[20px] font-semibold text-[#1B1C1A]">
              Xuất PDF chuẩn in sách thật
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#56423D] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {/* Paper size */}
          <div>
            <p className="mb-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#8A726C]">
              Khổ giấy thành phẩm
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "a5", title: "A5 Dọc", sub: "148 × 210mm" },
                  { id: "a4", title: "A4 Dọc", sub: "210 × 297mm" },
                  { id: "square", title: "Vuông", sub: "200 × 200mm" },
                ] as const
              ).map((p) => {
                const act = paperPreset === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaperPreset(p.id)}
                    style={
                      act
                        ? { borderColor: accentHex, backgroundColor: `${accentHex}12` }
                        : undefined
                    }
                    className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                      act
                        ? "text-[#1B1C1A]"
                        : "border-black/10 bg-white text-[#56423D] hover:border-black/25"
                    }`}
                  >
                    <div className="text-[12px] font-semibold">{p.title}</div>
                    <div className="text-[10px] opacity-75">{p.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2 rounded-2xl border border-black/8 bg-white p-3.5 text-[12.5px]">
            {[
              {
                checked: includeCover,
                set: setIncludeCover,
                title: "Trang bìa đầu sách",
                desc: "Bìa màu vải, ảnh bìa riêng, tên cuốn sổ và tác giả",
              },
              {
                checked: includeToc,
                set: setIncludeToc,
                title: "Trang Mục lục hành trình",
                desc: `Tự liệt kê toàn bộ ${pages.length} trang kèm số trang & địa điểm`,
              },
              {
                checked: bindingGutter,
                set: setBindingGutter,
                title: "Chừa lề gáy chẵn–lẻ (20mm)",
                desc: "Tự đẩy lề trong cho trang lẻ (trái) & trang chẵn (phải) để đóng gáy không mất chữ",
              },
              {
                checked: includeGpsMap,
                set: setIncludeGpsMap,
                title: `Trang Bản đồ lộ trình GPS cuối sổ (${gpsStops.length} điểm)`,
                desc:
                  gpsStops.length > 0
                    ? "Vẽ bản đồ vector nét căng không vỡ khi in, kèm bảng tọa độ các điểm dừng"
                    : "Chuyến đi chưa có ảnh gắn tọa độ GPS",
              },
            ].map((item, idx) => (
              <label
                key={idx}
                className="flex items-start gap-2.5 rounded-xl p-1.5 hover:bg-[#FAF8F5] cursor-pointer select-none"
              >
                <span
                  style={
                    item.checked
                      ? { backgroundColor: accentHex, borderColor: accentHex }
                      : undefined
                  }
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    item.checked ? "text-white" : "border-black/25 bg-white"
                  }`}
                >
                  {item.checked && <Check className="h-3 w-3" />}
                </span>
                <input
                  type="checkbox"
                  className="hidden"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[#1B1C1A]">{item.title}</span>
                  <span className="block text-[11px] text-[#7A6A60]">{item.desc}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              disabled={preparing}
              onClick={() => void handleGeneratePrintBooklet()}
              style={{ backgroundColor: accentHex }}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13px] font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {preparing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <BookOpen className="h-4 w-4" />
              )}
              <span>
                {preparing
                  ? "Đang dựng bản in chuẩn sách..."
                  : "Xuất PDF chuẩn in sách (Lưu PDF / In ngay)"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                setTimeout(() => onQuickPrintCurrent(), 120);
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white px-3 py-2 text-[11.5px] font-medium text-[#56423D] hover:bg-[#F3EFE9] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>In nhanh trang đang hiển thị trên màn hình</span>
            </button>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-center text-[10.5px] text-[#8A726C]">
            <MapPin className="h-3 w-3 shrink-0" />
            <span>
              Trong hộp thoại In, chọn <strong>Lưu thành PDF</strong> và bật{" "}
              <strong>Đồ họa nền (Background graphics)</strong> để giữ trọn màu giấy &amp; bìa.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
