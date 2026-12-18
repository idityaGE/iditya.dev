import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const background = await loadImage(fileURLToPath(new URL("./share-background.webp", import.meta.url)));
const ctx = createCanvas(1200, 630).getContext("2d");
for (const [name, file] of [
  ["Display", "jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg.woff2"],
  ["Mono", "or3nQ6H-1_WfwkMZI_qYFrcdmg.woff2"],
]) {
  if (!GlobalFonts.registerFromPath(`public/${file}`, name)) throw new Error(`Cannot load ${file}`);
}

// Keep the byline fixed and let longer titles grow upward into the dark area.
function layoutTitle(title) {
  const words = title.split(/\s+/);
  for (let size = 116; size >= 40; size -= 2) {
    ctx.font = `${size}px Display`;
    ctx.letterSpacing = `${-0.028 * size}px`;
    const lines = [];
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > 670) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    if (lines.length <= 3 && lines.every((text) => ctx.measureText(text).width <= 670)) {
      return { lines, size };
    }
  }
  throw new Error(`Share title is too long: ${title}`);
}

export function renderShareCard(title, byline) {
  ctx.drawImage(background, 0, 0);
  const { lines, size } = layoutTitle(title);
  ctx.fillStyle = "#fff";
  lines.forEach((line, i) => ctx.fillText(line, 74, 480 - (lines.length - 1 - i) * size));
  ctx.font = "26px Mono";
  ctx.letterSpacing = "-0.52px";
  ctx.fillStyle = "#cdd6e9";
  ctx.fillText(byline, 80, 550);
  return ctx.canvas.encodeSync("png");
}
