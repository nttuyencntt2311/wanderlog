import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

function optimizeUrl(url: string): string {
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/w_720,c_limit,q_auto:good,f_jpg/");
  }
  return url;
}

function extractJson(raw: string): Record<string, unknown> {
  const cleaned = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
    }
    throw new Error("Invalid JSON");
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ tripId: string }> }
) {
  const { tripId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip) {
    return NextResponse.json({ error: "Không tìm thấy chuyến đi" }, { status: 404 });
  }
  if (trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    ""
  ).trim();
  if (!apiKey) {
    return NextResponse.json({
      mode: "missing-key",
      error: "Chưa có GEMINI_API_KEY trong file .env.",
    });
  }

  const body = await request.json().catch(() => ({}));
  const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
  const imageMimeType =
    typeof body.mimeType === "string" && body.mimeType.startsWith("image/")
      ? body.mimeType
      : "image/jpeg";
  const imageUrl = typeof body.imageUrl === "string" ? body.imageUrl : "";

  let inlineData: { mimeType: string; data: string } | null = null;

  if (imageBase64) {
    const cleanB64 = imageBase64.includes(",")
      ? imageBase64.split(",").pop() || ""
      : imageBase64;
    if (cleanB64) {
      inlineData = { mimeType: imageMimeType, data: cleanB64 };
    }
  } else if (imageUrl) {
    try {
      const res = await fetch(optimizeUrl(imageUrl), {
        signal: AbortSignal.timeout(9000),
      });
      if (res.ok) {
        const ct = (res.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.byteLength <= 2_500_000) {
          inlineData = {
            mimeType: ct.startsWith("image/") ? ct : "image/jpeg",
            data: buf.toString("base64"),
          };
        }
      }
    } catch {
      inlineData = null;
    }
  }

  if (!inlineData) {
    return NextResponse.json(
      { error: "Không đọc được ảnh vé/hóa đơn. Bạn chọn lại ảnh khác nhé." },
      { status: 400 }
    );
  }

  const prompt = `Bạn là trợ lý trích xuất thông tin thẻ lưu niệm (Smart Keepsake) cho cuốn sổ du lịch "${trip.title}".
Hãy đọc kỹ ảnh chụp vé tàu, vé máy bay, hóa đơn quán ăn/cà phê hoặc bưu thiếp đính kèm và trả về DUY NHẤT 1 JSON object hợp lệ (không markdown):
{
  "kind": "chọn 1 trong: ferry (vé tàu cao tốc/phà/xe khách), ticket (vé máy bay), receipt (hóa đơn quán ăn/cà phê/mua sắm), postmark (dấu bưu điện/bưu thiếp)",
  "fromCode": "mã 3 chữ điểm đi nếu là vé, vd RKG hoặc SGN",
  "fromCity": "tên điểm đi, vd Rạch Giá",
  "toCode": "mã 3 chữ điểm đến nếu là vé, vd NDU hoặc PQC",
  "toCity": "tên điểm đến, vd Đảo Nam Du",
  "carrier": "tên hãng tàu/bay, vd SUPERDONG hoặc VIETNAM AIRLINES",
  "vesselName": "tên tàu/số hiệu chuyến nếu có, vd SUPERDONG IX hoặc VN123",
  "departureTime": "giờ khởi hành nếu có, vd 06:30",
  "seat": "số ghế nếu có, vd A12",
  "date": "ngày trên vé/hóa đơn, vd 16/12/2026",
  "shopName": "tên quán nếu là hóa đơn",
  "location": "địa chỉ/khu vực ngắn gọn",
  "items": [{"name": "Tên món", "price": "45.000đ"}],
  "total": "tổng tiền nếu là hóa đơn",
  "note": "lời nhắn ngắn dễ thương 4-8 chữ tiếng Việt",
  "stampText": "chữ trên dấu mộc nếu là postmark",
  "postalCode": "mã bưu chính hoặc năm"
}
Chỉ điền những trường có thật trong ảnh hoặc suy luận hợp lý từ ngữ cảnh chuyến đi "${trip.title}".`;

  const models = [
    ...(process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL.trim()] : []),
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3.6-flash",
    "gemini-3.8-flash",
  ];

  let rawText = "";
  let lastError = "";
  let lastStatus = 0;

  for (const model of Array.from(new Set(models))) {
    try {
      const supportsMinimal = /(flash-lite|3\.6-flash|3\.5-flash$)/i.test(model);
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }, { inlineData }] }],
            generationConfig: {
              maxOutputTokens: 2048,
              responseMimeType: "application/json",
              thinkingConfig: {
                thinkingLevel: supportsMinimal ? "MINIMAL" : "LOW",
              },
            },
          }),
          signal: AbortSignal.timeout(30000),
        }
      );

      if (!res.ok) {
        lastStatus = res.status;
        lastError = `HTTP ${res.status}`;
        continue;
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text || "")
        .join("")
        .trim();
      if (text) {
        rawText = text;
        break;
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error";
    }
  }

  if (!rawText) {
    return NextResponse.json(
      {
        error:
          lastStatus === 503
            ? "Máy chủ Gemini đang quá tải tạm thời (503). Bạn thử bấm quét lại sau vài giây nhé."
            : `AI chưa quét được ảnh (${lastError || "timeout"}).`,
      },
      { status: lastStatus === 503 ? 503 : 502 }
    );
  }

  try {
    const parsed = extractJson(rawText);
    const kind =
      parsed.kind === "ferry" ||
      parsed.kind === "ticket" ||
      parsed.kind === "receipt" ||
      parsed.kind === "postmark"
        ? parsed.kind
        : "receipt";
    return NextResponse.json({
      mode: "ai",
      keepsake: {
        kind,
        fromCode: typeof parsed.fromCode === "string" ? parsed.fromCode.slice(0, 6) : "",
        fromCity: typeof parsed.fromCity === "string" ? parsed.fromCity.slice(0, 40) : "",
        toCode: typeof parsed.toCode === "string" ? parsed.toCode.slice(0, 6) : "",
        toCity: typeof parsed.toCity === "string" ? parsed.toCity.slice(0, 40) : "",
        carrier: typeof parsed.carrier === "string" ? parsed.carrier.slice(0, 40) : "",
        vesselName: typeof parsed.vesselName === "string" ? parsed.vesselName.slice(0, 40) : "",
        departureTime:
          typeof parsed.departureTime === "string" ? parsed.departureTime.slice(0, 16) : "",
        seat: typeof parsed.seat === "string" ? parsed.seat.slice(0, 16) : "",
        date: typeof parsed.date === "string" ? parsed.date.slice(0, 24) : "",
        shopName: typeof parsed.shopName === "string" ? parsed.shopName.slice(0, 50) : "",
        location: typeof parsed.location === "string" ? parsed.location.slice(0, 50) : "",
        items: Array.isArray(parsed.items)
          ? parsed.items
              .slice(0, 6)
              .map((it: { name?: unknown; price?: unknown }) => ({
                name: typeof it?.name === "string" ? it.name.slice(0, 40) : "",
                price: typeof it?.price === "string" ? it.price.slice(0, 20) : "",
              }))
              .filter((it) => it.name)
          : [],
        total: typeof parsed.total === "string" ? parsed.total.slice(0, 24) : "",
        note: typeof parsed.note === "string" ? parsed.note.slice(0, 60) : "",
        stampText: typeof parsed.stampText === "string" ? parsed.stampText.slice(0, 40) : "",
        postalCode: typeof parsed.postalCode === "string" ? parsed.postalCode.slice(0, 20) : "",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "AI chưa đọc rõ chữ trên ảnh này. Bạn có thể tự điền nhanh bên dưới nhé." },
      { status: 502 }
    );
  }
}
