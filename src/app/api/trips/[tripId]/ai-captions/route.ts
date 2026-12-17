import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

interface PageRequestItem {
  pageId: string;
  pageNumber: number;
  photoIds: string[];
  existingTitle?: string;
}

interface AiPageCaptionResult {
  pageId: string;
  title: string;
  story: string;
  photoCaptions?: Record<string, string>;
}

function optimizeImageUrlForVision(url: string): string {
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/w_320,c_limit,q_auto:low,f_jpg/");
  }
  return url;
}

async function fetchImageAsInlinePart(url: string): Promise<{
  inlineData: { mimeType: string; data: string };
} | null> {
  try {
    const res = await fetch(optimizeImageUrlForVision(url), {
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "image/jpeg";
    const mimeType = contentType.split(";")[0].trim();
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength > 1_200_000) return null;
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

function extractJsonPayload(raw: string): unknown {
  const cleaned = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstObj = cleaned.indexOf("{");
    const lastObj = cleaned.lastIndexOf("}");
    if (firstObj !== -1 && lastObj > firstObj) {
      return JSON.parse(cleaned.slice(firstObj, lastObj + 1));
    }
    const firstArr = cleaned.indexOf("[");
    const lastArr = cleaned.lastIndexOf("]");
    if (firstArr !== -1 && lastArr > firstArr) {
      return JSON.parse(cleaned.slice(firstArr, lastArr + 1));
    }
    throw new Error("No valid JSON block found");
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

  const trip = await prisma.trip.findUnique({
    where: { id: tripId },
    include: {
      photos: true,
    },
  });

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
      error:
        "Chưa cấu hình GEMINI_API_KEY trong file .env (lấy miễn phí tại aistudio.google.com rồi thêm GEMINI_API_KEY=... vào .env).",
    });
  }

  const body = await request.json().catch(() => ({}));
  const reqPages: PageRequestItem[] = Array.isArray(body.pages)
    ? body.pages.slice(0, 6)
    : [];
  const tone =
    body.tone === "editorial" || body.tone === "playful" ? body.tone : "poetic";
  const userPrompt =
    typeof body.prompt === "string" ? body.prompt.trim().slice(0, 300) : "";
  const includePhotoCaptions = body.includePhotoCaptions !== false;

  if (reqPages.length === 0) {
    return NextResponse.json({ error: "Không có trang nào để viết lời." }, { status: 400 });
  }

  const photoById = new Map(trip.photos.map((p) => [p.id, p]));

  const parts: Array<
    { text: string } | { inlineData: { mimeType: string; data: string } }
  > = [];

  const toneGuide =
    tone === "playful"
      ? "Giọng văn vui nhộn, trẻ trung, dí dỏm kiểu kể chuyện với hội bạn thân (tự nhiên, đời thường, không sến)."
      : tone === "editorial"
      ? "Giọng văn tinh giản, sâu lắng, sắc sảo kiểu tạp chí du lịch Kinfolk / Monocle."
      : "Giọng văn ấm áp, giàu cảm xúc, tinh tế như viết nhật ký tay lưu giữ kỷ niệm sau chuyến đi.";

  const headerPrompt = `Bạn là người viết lời cho cuốn sổ ảnh kỷ niệm WanderLog bằng tiếng Việt.
Hãy QUAN SÁT KỸ TỪNG BỨC ẢNH của mỗi trang dưới đây (người trong ảnh, biểu cảm, trang phục, hành động, cảnh vật, màu trời, ánh sáng, món ăn, thời điểm sáng/chiều/tối) để viết tiêu đề và lời tâm sự thật tự nhiên, có hồn, bám đúng những gì nhìn thấy — TUYỆT ĐỐI KHÔNG viết văn mẫu sáo rỗng hay lặp lại ý giữa các trang.

Thông tin cuốn sổ:
- Tên cuốn sổ / chuyến đi: "${trip.title}"
- Giọng văn: ${toneGuide}
${userPrompt ? `- Ghi chú thêm của chủ sổ: "${userPrompt}"` : ""}

Trả về DUY NHẤT một JSON object hợp lệ (không markdown, không giải thích) theo đúng cấu trúc:
{
  "pages": [
    {
      "pageId": "giữ đúng pageId của trang",
      "title": "Tiêu đề ngắn 3-8 chữ tiếng Việt giàu hình ảnh, bám đúng nội dung các ảnh trang đó",
      "story": "Đoạn tâm sự 1-3 câu tự nhiên, nhắc tới chi tiết thật thấy trong ảnh",
      "photoCaptions": {
        "photoId_1": "Chú thích ngắn 3-7 chữ bám đúng bức ảnh đó"
      }
    }
  ]
}
${includePhotoCaptions ? "Hãy điền photoCaptions cho từng photoId có trong mỗi trang." : 'Để "photoCaptions": {} cho mọi trang.'}`;

  parts.push({ text: headerPrompt });

  let attachedImagesCount = 0;

  for (const pg of reqPages) {
    const validPhotos = (pg.photoIds || [])
      .filter((id) => photoById.has(id))
      .slice(0, 3)
      .map((id) => photoById.get(id)!);

    if (validPhotos.length === 0) continue;

    const fetched = await Promise.all(
      validPhotos.map((ph) => fetchImageAsInlinePart(ph.imageUrl))
    );

    const metaLines = validPhotos
      .map((ph, i) => {
        const dt = ph.takenAt
          ? new Date(ph.takenAt).toLocaleDateString("vi-VN")
          : "";
        const loc = ph.provinceName || "";
        return `  - Ảnh ${i + 1} (photoId="${ph.id}")${dt ? `, ngày ${dt}` : ""}${loc ? `, tại ${loc}` : ""}`;
      })
      .join("\n");

    parts.push({
      text: `\n--- TRANG ${pg.pageNumber} (pageId="${pg.pageId}") ---\n${metaLines}`,
    });

    for (let i = 0; i < validPhotos.length; i++) {
      const imgPart = fetched[i];
      if (imgPart) {
        parts.push({ text: `[Ảnh photoId="${validPhotos[i].id}"]` });
        parts.push(imgPart);
        attachedImagesCount++;
      }
    }
  }

  if (attachedImagesCount === 0) {
    return NextResponse.json(
      { error: "Không tải được ảnh của các trang này để AI quan sát." },
      { status: 400 }
    );
  }

  const configuredModel = (process.env.GEMINI_MODEL || "").trim();
  const baseModels = [
    ...(configuredModel ? [configuredModel] : []),
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3.6-flash",
    "gemini-3.8-flash",
    "gemini-3.7-flash",
    "gemini-4-hydrogen",
  ];
  const models = Array.from(new Set(baseModels));
  let rawJsonText = "";
  let lastError = "";
  let lastStatus = 0;

  const tryDiscoverVisionModels = async (): Promise<string[]> => {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
        { signal: AbortSignal.timeout(8000) }
      );
      if (!res.ok) return [];
      const listData = await res.json();
      const rawList = Array.isArray(listData?.models) ? listData.models : [];
      return rawList
        .filter(
          (m: { name?: string; supportedGenerationMethods?: string[] }) =>
            typeof m.name === "string" &&
            /gemini-.*(flash|pro)/i.test(m.name) &&
            !/(tts|audio|embedding|imagen|veo|robotics|computer-use|live|image-generation|omni|pro-preview|2\.0|2\.5)/i.test(
              m.name
            ) &&
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes("generateContent")
        )
        .map((m: { name: string }) => m.name.replace(/^models\//, ""))
        .reverse()
        .slice(0, 4);
    } catch {
      return [];
    }
  };

  let discoveredAdded = false;
  for (let mIdx = 0; mIdx < models.length; mIdx++) {
    const model = models[mIdx];
    const maxAttempts = 1;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const supportsMinimal = /(flash-lite|3\.6-flash|3\.5-flash$)/i.test(model);
        const generationConfig: Record<string, unknown> = {
          maxOutputTokens: 4096,
          responseMimeType: "application/json",
          thinkingConfig: {
            thinkingLevel: supportsMinimal ? "MINIMAL" : "LOW",
          },
        };

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts }],
              generationConfig,
            }),
            signal: AbortSignal.timeout(30000),
          }
        );

        if (!res.ok) {
          const errBody = await res.text().catch(() => "");
          let apiMsg = "";
          try {
            const parsedErr = JSON.parse(errBody);
            apiMsg = parsedErr?.error?.message || "";
          } catch {
            apiMsg = errBody.slice(0, 160);
          }
          lastStatus = res.status;
          lastError = `HTTP ${res.status}${apiMsg ? `: ${apiMsg}` : ""}`;
          console.error(`[ai-captions] model=${model} attempt=${attempt + 1} failed:`, lastError);

          if (res.status === 400 && /API key not valid/i.test(apiMsg)) {
            return NextResponse.json(
              {
                error:
                  "GEMINI_API_KEY trong file .env chưa hợp lệ. Bạn kiểm tra lại key tại aistudio.google.com/apikey nhé.",
              },
              { status: 400 }
            );
          }
          if (res.status === 503 && attempt + 1 < maxAttempts) {
            await new Promise((r) => setTimeout(r, 1500));
            continue;
          }
          break;
        }

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text || "")
          .join("")
          .trim();
        if (text) {
          rawJsonText = text;
          break;
        }
        const finishReason = data?.candidates?.[0]?.finishReason;
        lastError = finishReason ? `finishReason=${finishReason}` : "Empty candidate";
        console.error(`[ai-captions] model=${model} empty text:`, lastError);
        break;
      } catch (err) {
        lastError = err instanceof Error ? err.message : "Network error";
        console.error(`[ai-captions] model=${model} exception:`, lastError);
        break;
      }
    }

    if (rawJsonText) break;

    if (!discoveredAdded && mIdx === models.length - 1) {
      discoveredAdded = true;
      const discovered = await tryDiscoverVisionModels();
      for (const dm of discovered) {
        if (!models.includes(dm)) models.push(dm);
      }
    }
  }

  if (!rawJsonText) {
    const friendlyMsg =
      lastStatus === 429
        ? "Gemini API đang chạm giới hạn gọi miễn phí trong phút này. Bạn đợi khoảng 15–30 giây rồi bấm lại nhé."
        : lastStatus === 503
        ? "Máy chủ Gemini đang quá tải tạm thời (503). Bạn đợi vài giây rồi bấm lại nhé."
        : `AI chưa phản hồi được (${lastError || "timeout"}).`;
    return NextResponse.json(
      { error: friendlyMsg },
      { status: lastStatus === 429 ? 429 : lastStatus === 503 ? 503 : 502 }
    );
  }

  try {
    const parsed = extractJsonPayload(rawJsonText) as
      | { pages?: AiPageCaptionResult[] }
      | AiPageCaptionResult[];
    const list = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.pages)
      ? parsed.pages
      : [];

    const results: AiPageCaptionResult[] = list
      .filter((p) => p && typeof p.pageId === "string")
      .map((p) => ({
        pageId: p.pageId,
        title: typeof p.title === "string" ? p.title.trim() : "",
        story: typeof p.story === "string" ? p.story.trim() : "",
        photoCaptions:
          p.photoCaptions && typeof p.photoCaptions === "object"
            ? p.photoCaptions
            : undefined,
      }));

    return NextResponse.json({ mode: "ai", results });
  } catch (err) {
    console.error("[ai-captions] JSON parse error:", err, "raw=", rawJsonText.slice(0, 400));
    return NextResponse.json(
      { error: "Kết quả từ AI chưa đúng định dạng JSON. Bạn bấm thử lại giúp mình nhé." },
      { status: 502 }
    );
  }
}
