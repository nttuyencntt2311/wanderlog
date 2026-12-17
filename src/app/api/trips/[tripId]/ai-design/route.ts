import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import type {
  WrapbookDecorPreset,
  WrapbookMemoryArtifact,
  WrapbookPage,
  WrapbookStyleId,
} from "@/lib/open-scrapbook-types";

const ALLOWED_STYLES = new Set<WrapbookStyleId>([
  "kinfolk",
  "hobonichi",
  "photobook",
  "cosmos",
  "airmail",
  "cafe-receipt",
  "darkroom",
  "gps-map",
  "pantone",
  "widescreen",
]);

const ALLOWED_DECORS = new Set<WrapbookDecorPreset>([
  "clean",
  "washi",
  "stamps",
  "stitched",
  "polaroid",
]);

const ALLOWED_COVERS = new Set([
  "#8C3B28",
  "#354B3B",
  "#23354F",
  "#252321",
  "#E9DFD1",
]);

const ALLOWED_STICKERS = new Set([
  "iced-coffee",
  "paperclip",
  "washi-terra",
  "washi-sage",
  "washi-butter",
  "stamp-vn",
  "tape-memories",
  "tape-wander",
  "sunflower",
  "doodle-heart",
  "suitcase",
  "pho",
  "camera35",
  "filmroll",
  "compass",
  "scooter",
  "sparkle-stars",
  "pine",
]);

function optimizeImageUrlForVision(url: string): string {
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/w_512,c_limit,q_auto:low,f_jpg/");
  }
  return url;
}

async function fetchImageAsInlinePart(url: string): Promise<{
  inlineData: { mimeType: string; data: string };
} | null> {
  try {
    const res = await fetch(optimizeImageUrlForVision(url), {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "image/jpeg";
    const mimeType = contentType.split(";")[0].trim();
    const buf = Buffer.from(await res.arrayBuffer());
    // Skip unusually huge buffers > 1.5MB
    if (buf.byteLength > 1_500_000) return null;
    return {
      inlineData: {
        mimeType: mimeType.startsWith("image/") ? mimeType : "image/jpeg",
        data: buf.toString("base64"),
      },
    };
  } catch {
    return null;
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ tripId: string }> },
) {
  const { tripId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trip = await prisma.trip.findUnique({
    where: { id: tripId },
    include: {
      photos: {
        orderBy: [{ takenAt: "asc" }, { sortOrder: "asc" }],
      },
    },
  });

  if (!trip) {
    return NextResponse.json({ error: "Không tìm thấy chuyến đi" }, { status: 404 });
  }

  if (trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => ({}));
  const userPrompt = typeof body.prompt === "string" ? body.prompt.trim().slice(0, 400) : "";
  const tone =
    body.tone === "editorial" || body.tone === "playful" ? body.tone : "poetic";

  const selectedPhotos = trip.photos.slice(0, 12);
  if (selectedPhotos.length === 0) {
    return NextResponse.json(
      { error: "Chuyến đi chưa có ảnh nào. Hãy tải ít nhất 1 tấm ảnh lên trước nhé." },
      { status: 400 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      mode: "fallback",
      notice:
        "Chưa có GEMINI_API_KEY trong file .env (lấy miễn phí tại aistudio.google.com). Đang dùng chế độ dàn trang nhanh theo ảnh của bạn.",
    });
  }

  // Fetch thumbnails in parallel for multimodal vision
  const imageParts = await Promise.all(
    selectedPhotos.map((p) => fetchImageAsInlinePart(p.imageUrl)),
  );

  const validIndexedPhotos = selectedPhotos
    .map((p, idx) => ({ photo: p, idx, part: imageParts[idx] }))
    .filter((entry) => entry.part !== null);

  if (validIndexedPhotos.length === 0) {
    return NextResponse.json({
      mode: "fallback",
      notice: "Không tải được ảnh xem trước cho AI, đang dùng chế độ dàn trang nhanh.",
    });
  }

  const toneGuide =
    tone === "playful"
      ? "Giọng văn tự nhiên, dí dỏm, gần gũi kiểu kể chuyện với bạn thân (không sến)."
      : tone === "editorial"
      ? "Giọng văn tinh giản, sắc sảo kiểu tạp chí du lịch Kinfolk / Monocle."
      : "Giọng văn giàu cảm xúc, ấm áp, tinh tế như viết nhật ký tay sau chuyến đi.";

  const photoMetaSummary = validIndexedPhotos
    .map(
      ({ photo, idx }) =>
        `Ảnh #${idx}: takenAt=${photo.takenAt ? new Date(photo.takenAt).toLocaleDateString("vi-VN") : "không rõ"}, province=${photo.provinceName || "không rõ"}, existingCaption=${photo.caption || "trống"}`,
    )
    .join("\n");

  const systemInstruction = `Bạn là Giám đốc Nghệ thuật (Art Director) thiết kế sách ảnh nhật ký du lịch WanderLog bằng tiếng Việt.
Hãy QUAN SÁT KỸ TỪNG TẤM ẢNH người dùng gửi (màu sắc chủ đạo, ánh sáng, món ăn, cảnh vật, con người, thời tiết) để thiết kế trọn bộ một cuốn Wrapbook có hồn, KHÔNG viết văn mẫu chung chung.

Thông tin chuyến đi:
- Tên chuyến đi: "${trip.title}"
- Yêu cầu riêng của người dùng: "${userPrompt || "Tự cảm nhận màu sắc & cảm xúc từ bộ ảnh để thiết kế đẹp và hợp gu nhất"}"
- Phong cách lời văn: ${toneGuide}
- Danh sách ảnh (theo đúng thứ tự ảnh đính kèm):
${photoMetaSummary}

Trả về DUY NHẤT một JSON object hợp lệ (không markdown) theo đúng schema sau:
{
  "vibeName": "Tên ngắn 2-5 chữ cho vibe bạn cảm nhận từ bộ ảnh",
  "cover": {
    "color": "Chọn 1 mã màu bìa vải hợp nhất trong: #8C3B28, #354B3B, #23354F, #252321, #E9DFD1",
    "subtitle": "Câu đề từ ngắn (6-12 chữ) gợi đúng không khí bộ ảnh",
    "coverPhotoIndex": 0
  },
  "photoCaptions": {
    "0": "Chú thích ngắn 5-12 chữ bám đúng chi tiết thấy trong ảnh #0"
  },
  "pages": [
    {
      "style": "Chọn 1 trong: kinfolk, hobonichi, photobook, cosmos, airmail, cafe-receipt, darkroom, gps-map, pantone, widescreen",
      "title": "Tiêu đề chương tiếng Việt giàu hình ảnh, bám đúng nội dung các ảnh trong trang này",
      "mood": "1-2 chữ cảm xúc tiếng Việt",
      "location": "Địa danh thấy trong ảnh hoặc tên chuyến đi",
      "story": "Đoạn nhật ký 2-3 câu tự nhiên, nhắc tới chi tiết thật nhìn thấy trong ảnh (màu trời, món ăn, góc phố...)",
      "paperBg": "Mã hex màu giấy phù hợp: #FAF5EB, #FBF0F2, #EBF2E8, #ECF2FA, #EFE2D0, #FDF6DE, #1E1D1B",
      "decorPreset": "Chọn 1 trong: clean, washi, stamps, stitched, polaroid",
      "photoIndices": [0, 1],
      "weather": { "icon": "sun|cloudsun|cloud|rain|moon", "temp": "24°C", "note": "Mô tả thời tiết khớp ánh sáng trong ảnh" },
      "stickerArtIds": ["iced-coffee"],
      "artifact": null
    }
  ]
}

Quy tắc bắt buộc:
1. Mọi ảnh từ 0 đến ${validIndexedPhotos.length - 1} phải được phân bổ vào các trang (mỗi trang 1–3 ảnh, ưu tiên gom ảnh cùng bối cảnh/màu sắc vào cùng trang, thay đổi style xen kẽ giữa các trang để cuốn sổ sinh động).
2. stickerArtIds chỉ dùng các ID hợp lệ: iced-coffee, paperclip, washi-terra, washi-sage, washi-butter, stamp-vn, tape-memories, tape-wander, sunflower, doodle-heart, suitcase, pho, camera35, filmroll, compass, scooter, sparkle-stars, pine.
3. Nếu một trang có ảnh đồ ăn / quán cà phê, có thể tạo "artifact": { "kind": "receipt", "shopName": "TÊN QUÁN GỢI Ý", "location": "...", "items": [{"name": "Món thấy trong ảnh", "price": "55.000đ"}], "total": "110.000đ", "note": "Lời nhắn ngắn" }. Nếu có ảnh sân bay/di chuyển, có thể tạo "artifact": { "kind": "ticket", "fromCode": "SGN", "fromCity": "TP.HCM", "toCode": "DLI", "toCity": "Đà Lạt", "carrier": "WANDERLOG AIR", "seat": "12A", "accentColor": "#9D3D26" }. Nếu không cần thì để "artifact": null.`;

  const contents = [
    {
      role: "user",
      parts: [
        { text: systemInstruction },
        ...validIndexedPhotos.map((entry) => entry.part!),
      ],
    },
  ];

  const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-flash"];
  let rawJsonText = "";
  let lastError = "";

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.75,
              responseMimeType: "application/json",
            },
          }),
          signal: AbortSignal.timeout(45000),
        },
      );

      if (!res.ok) {
        lastError = `HTTP ${res.status}`;
        continue;
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof text === "string" && text.trim()) {
        rawJsonText = text.trim();
        break;
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error";
    }
  }

  if (!rawJsonText) {
    return NextResponse.json({
      mode: "fallback",
      notice: `AI tạm thời chưa phản hồi (${lastError || "timeout"}). Đang dùng chế độ dàn trang nhanh.`,
    });
  }

  try {
    const cleaned = rawJsonText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;

    const baseTs = Date.now();
    const coverRaw = (parsed.cover || {}) as Record<string, unknown>;
    const coverColor =
      typeof coverRaw.color === "string" && ALLOWED_COVERS.has(coverRaw.color)
        ? coverRaw.color
        : "#8C3B28";
    const coverIdx =
      typeof coverRaw.coverPhotoIndex === "number" &&
      validIndexedPhotos[coverRaw.coverPhotoIndex]
        ? coverRaw.coverPhotoIndex
        : 0;
    const coverPhotoId = validIndexedPhotos[coverIdx]?.photo.id || selectedPhotos[0].id;
    const coverSubtitle =
      typeof coverRaw.subtitle === "string" && coverRaw.subtitle.trim()
        ? coverRaw.subtitle.trim()
        : `Hành trình ${trip.title}`;

    // Map photoCaptions from index -> real photoId
    const photoCaptions: Record<string, string> = {};
    if (parsed.photoCaptions && typeof parsed.photoCaptions === "object") {
      for (const [k, val] of Object.entries(parsed.photoCaptions as Record<string, unknown>)) {
        const idx = Number(k);
        if (!Number.isNaN(idx) && validIndexedPhotos[idx] && typeof val === "string" && val.trim()) {
          photoCaptions[validIndexedPhotos[idx].photo.id] = val.trim().slice(0, 140);
        }
      }
    }

    const rawPages = Array.isArray(parsed.pages) ? parsed.pages : [];
    const mappedPages: WrapbookPage[] = rawPages
      .map((rp: unknown, pageIdx: number): WrapbookPage | null => {
        if (!rp || typeof rp !== "object") return null;
        const p = rp as Record<string, unknown>;
        const style: WrapbookStyleId =
          typeof p.style === "string" && ALLOWED_STYLES.has(p.style as WrapbookStyleId)
            ? (p.style as WrapbookStyleId)
            : "kinfolk";
        const decorPreset: WrapbookDecorPreset =
          typeof p.decorPreset === "string" &&
          ALLOWED_DECORS.has(p.decorPreset as WrapbookDecorPreset)
            ? (p.decorPreset as WrapbookDecorPreset)
            : "clean";

        const rawIndices = Array.isArray(p.photoIndices) ? p.photoIndices : [];
        const photoIds = rawIndices
          .map((i) => (typeof i === "number" ? validIndexedPhotos[i]?.photo.id : null))
          .filter((id): id is string => Boolean(id));

        const rawStickers = Array.isArray(p.stickerArtIds) ? p.stickerArtIds : [];
        const stickers = rawStickers
          .filter((id): id is string => typeof id === "string" && ALLOWED_STICKERS.has(id))
          .slice(0, 2)
          .map((artId, sIdx) => ({
            id: `ai_st_${baseTs}_${pageIdx}_${sIdx}`,
            artId,
            x: sIdx === 0 ? 85 : 5,
            y: sIdx === 0 ? 74 : 78,
            rotation: sIdx === 0 ? -8 : 8,
            scale: 0.92,
          }));

        const artifacts: WrapbookMemoryArtifact[] = [];
        if (p.artifact && typeof p.artifact === "object") {
          const a = p.artifact as Record<string, unknown>;
          if (a.kind === "receipt") {
            artifacts.push({
              id: `ai_art_${baseTs}_${pageIdx}`,
              kind: "receipt",
              x: 64,
              y: 52,
              rotation: 3,
              shopName: typeof a.shopName === "string" ? a.shopName : "TIỆM QUEN",
              location: typeof a.location === "string" ? a.location : trip.title,
              date: new Date().toLocaleDateString("vi-VN"),
              items: Array.isArray(a.items)
                ? a.items.slice(0, 4).map((it: unknown) => {
                    const row = (it || {}) as Record<string, unknown>;
                    return {
                      name: typeof row.name === "string" ? row.name : "Món ngon",
                      price: typeof row.price === "string" ? row.price : "50.000đ",
                    };
                  })
                : [{ name: "Cà phê địa phương", price: "50.000đ" }],
              total: typeof a.total === "string" ? a.total : "100.000đ",
              note: typeof a.note === "string" ? a.note : "Một bữa thật đáng nhớ.",
            });
          } else if (a.kind === "ticket") {
            artifacts.push({
              id: `ai_art_${baseTs}_${pageIdx}`,
              kind: "ticket",
              x: 54,
              y: 62,
              rotation: -3,
              fromCode: typeof a.fromCode === "string" ? a.fromCode.slice(0, 5) : "SGN",
              fromCity: typeof a.fromCity === "string" ? a.fromCity : "Khởi hành",
              toCode: typeof a.toCode === "string" ? a.toCode.slice(0, 5) : "DLI",
              toCity: typeof a.toCity === "string" ? a.toCity : trip.title,
              carrier: typeof a.carrier === "string" ? a.carrier : "WANDERLOG AIR",
              seat: typeof a.seat === "string" ? a.seat : "14A",
              date: new Date().toLocaleDateString("vi-VN"),
              accentColor: typeof a.accentColor === "string" ? a.accentColor : "#9D3D26",
            });
          }
        }

        const wRaw = (p.weather || null) as Record<string, unknown> | null;
        const validIcons = new Set(["sun", "cloudsun", "cloud", "rain", "moon"]);
        const weather =
          wRaw && typeof wRaw.icon === "string" && validIcons.has(wRaw.icon)
            ? {
                icon: wRaw.icon as "sun" | "cloudsun" | "cloud" | "rain" | "moon",
                temp: typeof wRaw.temp === "string" ? wRaw.temp : "24°C",
                note: typeof wRaw.note === "string" ? wRaw.note : "Trời dễ chịu",
              }
            : null;

        return {
          id: `wb_ai_${baseTs}_${pageIdx}`,
          style,
          title:
            typeof p.title === "string" && p.title.trim()
              ? p.title.trim()
              : `Chương ${String(pageIdx + 1).padStart(2, "0")}`,
          date: new Date().toLocaleDateString("vi-VN"),
          location:
            typeof p.location === "string" && p.location.trim()
              ? p.location.trim()
              : trip.title,
          mood:
            typeof p.mood === "string" && p.mood.trim() ? p.mood.trim() : "Bình yên",
          story:
            typeof p.story === "string" && p.story.trim()
              ? p.story.trim()
              : "Khoảnh khắc đáng nhớ trong chuyến đi.",
          photoIds,
          paperBg:
            typeof p.paperBg === "string" && /^#[0-9a-fA-F]{6}$/.test(p.paperBg)
              ? p.paperBg
              : "#FAF5EB",
          decorPreset,
          stickers,
          artifacts,
          weather,
        };
      })
      .filter((pg): pg is WrapbookPage => pg !== null);

    if (mappedPages.length === 0) {
      return NextResponse.json({
        mode: "fallback",
        notice: "AI chưa tạo đủ trang, đang chuyển sang chế độ dàn trang nhanh.",
      });
    }

    return NextResponse.json({
      mode: "gemini",
      vibeName:
        typeof parsed.vibeName === "string" && parsed.vibeName.trim()
          ? parsed.vibeName.trim()
          : "Thiết kế AI theo ảnh",
      cover: {
        color: coverColor,
        subtitle: coverSubtitle,
        coverPhotoId,
      },
      pages: mappedPages,
      photoCaptions,
    });
  } catch {
    return NextResponse.json({
      mode: "fallback",
      notice: "AI trả về định dạng chưa chuẩn, đang dùng chế độ dàn trang nhanh.",
    });
  }
}
