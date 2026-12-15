import type { TravelTemplateId } from "../../../wrapbook-catalog";
import type { WrapbookPageRendererFn } from "../../../shared/renderer-context";
import { renderEditorialPageInner } from "./editorial";
import { renderPolaroidPageInner } from "./polaroid";
import { renderAirmailPageInner } from "./airmail";
import { renderFilm35mmPageInner } from "./film35mm";
import { renderGpsMapPageInner } from "./gpsmap";
import { renderCafeReceiptPageInner } from "./cafereceipt";
import { renderSwissJpPageInner } from "./swissjp";
import { renderPantonePageInner } from "./pantone";
import { renderHobonichiPageInner } from "./hobonichi";
import { renderWidescreenPageInner } from "./widescreen";

export const TRAVEL_PAGE_RENDERERS: Record<TravelTemplateId, WrapbookPageRendererFn> = {
  editorial: renderEditorialPageInner,
  polaroid: renderPolaroidPageInner,
  airmail: renderAirmailPageInner,
  film35mm: renderFilm35mmPageInner,
  gpsmap: renderGpsMapPageInner,
  cafereceipt: renderCafeReceiptPageInner,
  swissjp: renderSwissJpPageInner,
  pantone: renderPantonePageInner,
  hobonichi: renderHobonichiPageInner,
  widescreen: renderWidescreenPageInner,
};
