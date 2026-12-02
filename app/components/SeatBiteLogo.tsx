"use client";

import { useEffect, useState } from "react";

type Props = {
  alt?: string;
  style?: React.CSSProperties;
};

export default function SeatBiteLogo({ alt = "SeatBite", style }: Props) {
  const [src, setSrc] = useState("/seatbite-logo.webp.jpg");

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.src = "/seatbite-logo.webp.jpg";
    image.onload = () => {
      if (!active) return;
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      context.drawImage(image, 0, 0);
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = frame.data;
      const width = canvas.width;
      const height = canvas.height;
      const visited = new Uint8Array(width * height);
      const queue = new Int32Array(width * height);
      let head = 0;
      let tail = 0;

      const isWhiteBackground = (index: number) => {
        const p = index * 4;
        const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
        return Math.min(r, g, b) > 195 && Math.max(r, g, b) - Math.min(r, g, b) < 48;
      };

      const add = (x: number, y: number) => {
        if (x < 0 || y < 0 || x >= width || y >= height) return;
        const index = y * width + x;
        if (visited[index] || !isWhiteBackground(index)) return;
        visited[index] = 1;
        queue[tail++] = index;
      };

      for (let x = 0; x < width; x++) {
        add(x, 0);
        add(x, height - 1);
      }
      for (let y = 0; y < height; y++) {
        add(0, y);
        add(width - 1, y);
      }

      while (head < tail) {
        const index = queue[head++];
        const x = index % width;
        const y = Math.floor(index / width);
        add(x - 1, y);
        add(x + 1, y);
        add(x, y - 1);
        add(x, y + 1);
      }

      for (let index = 0; index < visited.length; index++) {
        if (!visited[index]) continue;
        const p = index * 4;
        const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
        const min = Math.min(r, g, b);
        const alpha = Math.max(0, Math.min(255, Math.round((255 - min) * 4)));
        if (alpha === 0) {
          pixels[p + 3] = 0;
          continue;
        }
        const matte = 255 - alpha;
        pixels[p] = Math.max(0, Math.min(255, Math.round((r * 255 - 255 * matte) / alpha)));
        pixels[p + 1] = Math.max(0, Math.min(255, Math.round((g * 255 - 255 * matte) / alpha)));
        pixels[p + 2] = Math.max(0, Math.min(255, Math.round((b * 255 - 255 * matte) / alpha)));
        pixels[p + 3] = alpha;
      }

      context.putImageData(frame, 0, 0);
      if (active) setSrc(canvas.toDataURL("image/png"));
    };
    return () => { active = false; };
  }, []);

  return <img src={src} alt={alt} style={style} />;
}
