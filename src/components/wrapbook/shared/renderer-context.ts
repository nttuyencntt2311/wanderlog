import type React from "react";
import type {
  OpenPhotoItem,
  WrapbookCoverConfig,
  WrapbookPage,
} from "@/lib/open-scrapbook-types";

export type WrapbookPopoverId =
  | "cover"
  | "templates"
  | "layout"
  | "paper"
  | "typography"
  | "editorial"
  | "photo"
  | "autofill"
  | "ai-story"
  | "keepsake"
  | "design"
  | "export"
  | "more"
  | null;

export interface WrapbookPageRenderContext {
  tripTitle: string;
  authorName: string;
  totalDistanceKm: number;
  photos: OpenPhotoItem[];
  photoMap: Map<string, OpenPhotoItem>;
  canEdit: boolean;
  cover: WrapbookCoverConfig;
  pages: WrapbookPage[];
  onSelectPage: (pageId: string) => void;
  onUpdatePhotoCaption: (photoId: string, caption: string) => void;
  setOpenPopover: (next: WrapbookPopoverId) => void;
  setPhotoTarget: (target: { pageIndex: number; slotIndex: number }) => void;
  showToast: (msg: string) => void;
  updatePageAt: (
    pageIndex: number,
    updater: (pg: WrapbookPage) => WrapbookPage
  ) => void;
  updatePageExtra: (pageIndex: number, key: string, val: string) => void;
  renderEditorialMetaStrip: (
    pg: WrapbookPage,
    pageIndex: number
  ) => React.ReactNode;
  renderPhotoSlot: (
    pg: WrapbookPage,
    pageIndex: number,
    slotIndex: number,
    aspectClass: string,
    showCaption: boolean,
    fallbackCaption?: string
  ) => React.ReactNode;
  renderPolaroidCard: (
    pg: WrapbookPage,
    pageIndex: number,
    slotIndex: number,
    opts?: { aspect?: string; tilt?: string; compact?: boolean }
  ) => React.ReactNode;
}

export type WrapbookPageRendererFn = (
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) => React.ReactNode;
