"use client";

/**
 * Pure-browser 2x Retina PNG exporter for Wrapbook covers and pages.
 * Zero external npm dependencies: inlines computed styles and CORS-safe images
 * into an SVG <foreignObject> and rasterizes onto an HTMLCanvasElement.
 */

async function inlineImagesToDataUrls(clone: HTMLElement): Promise<void> {
  const imgs = Array.from(clone.querySelectorAll("img"));
  await Promise.all(
    imgs.map(async (img) => {
      const src = img.getAttribute("src");
      if (!src || src.startsWith("data:")) return;
      try {
        const loaded = await new Promise<HTMLImageElement>((resolve, reject) => {
          const temp = new Image();
          temp.crossOrigin = "anonymous";
          temp.onload = () => resolve(temp);
          temp.onerror = reject;
          temp.src = src;
        });
        const c = document.createElement("canvas");
        c.width = loaded.naturalWidth || img.width || 800;
        c.height = loaded.naturalHeight || img.height || 600;
        const ctx = c.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(loaded, 0, 0, c.width, c.height);
        const dataUrl = c.toDataURL("image/png");
        img.setAttribute("src", dataUrl);
      } catch {
        // Keep original src if remote host does not allow CORS
      }
    })
  );
}

function collectDocumentStyles(): string {
  const chunks: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const rules = sheet.cssRules;
      if (!rules) continue;
      for (const rule of Array.from(rules)) {
        chunks.push(rule.cssText);
      }
    } catch {
      // Cross-origin stylesheet (e.g., Google Fonts) cannot be read via cssRules
    }
  }
  return chunks.join("\n");
}

export async function exportElementToPng(
  element: HTMLElement,
  filename: string,
  scale = 2
): Promise<boolean> {
  const rect = element.getBoundingClientRect();
  const width = Math.max(1, Math.ceil(rect.width));
  const height = Math.max(1, Math.ceil(rect.height));

  const clone = element.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(".no-print").forEach((el) => el.remove());

  // Freeze root dimensions so Tailwind layout matches live viewport
  clone.style.margin = "0";
  clone.style.width = `${width}px`;
  clone.style.height = `${height}px`;
  clone.style.boxSizing = "border-box";

  await inlineImagesToDataUrls(clone);

  const cssText = collectDocumentStyles();
  const serialized = new XMLSerializer().serializeToString(clone);

  const svgMarkup = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <foreignObject width="100%" height="100%" x="0" y="0">
        <div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;overflow:hidden;">
          <style><![CDATA[${cssText}]]></style>
          ${serialized}
        </div>
      </foreignObject>
    </svg>
  `;

  const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = svgUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, width, height);

    const pngUrl = canvas.toDataURL("image/png", 1.0);
    const link = document.createElement("a");
    link.download = filename.endsWith(".png") ? filename : `${filename}.png`;
    link.href = pngUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
