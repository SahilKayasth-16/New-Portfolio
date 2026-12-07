import { useEffect, useRef } from 'react';
import { HERO_MEDIA } from '../data/portfolioData';

const ATLAS_COLS = 8;
const ATLAS_ROWS = 12;
const ATLAS_CELL_W = 320;
const ATLAS_CELL_H = 180;
const ATLAS_FRAMES = ATLAS_COLS * ATLAS_ROWS;
const LRU_MAX = 48;
const ANCHOR_STEP = 6;

/**
 * Global scroll-scrubbed canvas background spanning the entire portfolio.
 * - Uses WebCodecs ImageDecoder on supported browsers to scrub all 190 frames of the
 *   animated WebP forward on scroll down, backward on scroll up, and pause when idle.
 * - Falls back to a compact 96-frame sprite atlas on browsers without ImageDecoder.
 * - Preserves original colors and lighting with zero dark overlays or opacity reduction.
 */
export function GlobalScrollBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let destroyed = false;

    let viewportW = 0;
    let viewportH = 0;
    let totalFrames = 1;
    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawnFrame = -1;
    let rafId = 0;
    let lastTickTime = 0;

    // ImageDecoder state
    let decoder = null;
    const anchorCache = new Map();
    const lruCache = new Map();
    let isDecoding = false;
    let queuedFrame = -1;

    // Sprite atlas fallback state
    let atlasImage = null;

    function updateCanvasSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w === viewportW && h === viewportH && canvas.width === Math.round(w * dpr)) {
        return;
      }
      viewportW = w;
      viewportH = h;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnFrame = -1;
    }

    function computeCoverRect(srcW, srcH) {
      const srcRatio = srcW / srcH;
      const dstRatio = viewportW / Math.max(1, viewportH);
      let drawW;
      let drawH;
      let offsetX;
      let offsetY;

      if (dstRatio > srcRatio) {
        drawW = viewportW;
        drawH = viewportW / srcRatio;
        offsetX = 0;
        offsetY = (viewportH - drawH) * 0.5;
      } else {
        drawH = viewportH;
        drawW = viewportH * srcRatio;
        offsetX = (viewportW - drawW) * 0.5;
        offsetY = 0;
      }

      return { offsetX, offsetY, drawW, drawH };
    }

    function getCachedBitmap(index) {
      if (anchorCache.has(index)) return anchorCache.get(index);
      if (lruCache.has(index)) {
        const bmp = lruCache.get(index);
        lruCache.delete(index);
        lruCache.set(index, bmp);
        return bmp;
      }
      return null;
    }

    function storeLruBitmap(index, bitmap) {
      if (anchorCache.has(index)) return;
      if (lruCache.has(index)) {
        const existing = lruCache.get(index);
        if (existing !== bitmap) existing.close();
        lruCache.delete(index);
      }
      lruCache.set(index, bitmap);
      while (lruCache.size > LRU_MAX) {
        const oldestKey = lruCache.keys().next().value;
        const oldestBmp = lruCache.get(oldestKey);
        lruCache.delete(oldestKey);
        if (oldestBmp) oldestBmp.close();
      }
    }

    function findNearestCachedBitmap(target) {
      const exact = getCachedBitmap(target);
      if (exact) return { bitmap: exact, exact: true };

      let bestKey = -1;
      let bestDist = Infinity;

      for (const key of anchorCache.keys()) {
        const dist = Math.abs(key - target);
        if (dist < bestDist) {
          bestDist = dist;
          bestKey = key;
        }
      }
      for (const key of lruCache.keys()) {
        const dist = Math.abs(key - target);
        if (dist < bestDist) {
          bestDist = dist;
          bestKey = key;
        }
      }

      if (bestKey !== -1) {
        return {
          bitmap: anchorCache.get(bestKey) || lruCache.get(bestKey),
          exact: false,
        };
      }
      return { bitmap: null, exact: false };
    }

    function drawBitmap(bitmap) {
      const { offsetX, offsetY, drawW, drawH } = computeCoverRect(bitmap.width, bitmap.height);
      ctx.drawImage(bitmap, offsetX, offsetY, drawW, drawH);
    }

    function drawAtlasFrame(index) {
      if (!atlasImage || !atlasImage.complete || atlasImage.naturalWidth === 0) return false;
      const clamped = Math.max(0, Math.min(ATLAS_FRAMES - 1, index));
      const sx = (clamped % ATLAS_COLS) * ATLAS_CELL_W;
      const sy = Math.floor(clamped / ATLAS_COLS) * ATLAS_CELL_H;
      const { offsetX, offsetY, drawW, drawH } = computeCoverRect(ATLAS_CELL_W, ATLAS_CELL_H);
      ctx.drawImage(atlasImage, sx, sy, ATLAS_CELL_W, ATLAS_CELL_H, offsetX, offsetY, drawW, drawH);
      lastDrawnFrame = clamped;
      return true;
    }

    async function decodeFrame(index, pinAsAnchor = false) {
      if (!decoder || destroyed) return null;
      const result = await decoder.decode({ frameIndex: index });
      const videoFrame = result.image;
      try {
        const bitmap = await createImageBitmap(videoFrame);
        if (destroyed) {
          bitmap.close();
          return null;
        }
        if (pinAsAnchor) {
          if (!anchorCache.has(index)) {
            anchorCache.set(index, bitmap);
          } else {
            bitmap.close();
            return anchorCache.get(index);
          }
        } else {
          storeLruBitmap(index, bitmap);
        }
        return bitmap;
      } finally {
        videoFrame.close();
      }
    }

    async function processDecodeQueue() {
      if (isDecoding || destroyed || !decoder) return;
      isDecoding = true;
      try {
        while (queuedFrame !== -1 && !destroyed) {
          const next = queuedFrame;
          queuedFrame = -1;
          if (getCachedBitmap(next)) {
            if (Math.round(currentFrame) === next && lastDrawnFrame !== next) {
              drawBitmap(getCachedBitmap(next));
              lastDrawnFrame = next;
            }
            continue;
          }
          try {
            const bmp = await decodeFrame(next, next % ANCHOR_STEP === 0);
            if (bmp && !destroyed && Math.round(currentFrame) === next) {
              drawBitmap(bmp);
              lastDrawnFrame = next;
            }
          } catch {
            // Skip transient decode error on fast seeks
          }
        }
      } finally {
        isDecoding = false;
      }
    }

    function renderFrame(index) {
      const clamped = Math.max(0, Math.min(totalFrames - 1, index));
      if (clamped === lastDrawnFrame) return;

      if (atlasImage) {
        drawAtlasFrame(clamped);
        return;
      }

      if (!decoder) return;

      const { bitmap, exact } = findNearestCachedBitmap(clamped);
      if (bitmap) {
        drawBitmap(bitmap);
        if (exact) {
          lastDrawnFrame = clamped;
          return;
        }
      }

      queuedFrame = clamped;
      processDecodeQueue();
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTickTime = 0;
    }

    function stepAnimation(timestamp) {
      if (destroyed) return;

      if (reducedMotion) {
        currentFrame = 0;
        renderFrame(0);
        stopLoop();
        return;
      }

      if (!lastTickTime) lastTickTime = timestamp;
      const dt = Math.min((timestamp - lastTickTime) / 1000, 0.1);
      lastTickTime = timestamp;

      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) < 0.04) {
        currentFrame = targetFrame;
        renderFrame(Math.round(currentFrame));
        stopLoop();
        return;
      }

      const factor = 1 - Math.exp(-16 * dt);
      currentFrame += diff * factor;
      renderFrame(Math.round(currentFrame));
      rafId = requestAnimationFrame(stepAnimation);
    }

    function scheduleRender() {
      if (destroyed) return;
      if (reducedMotion) {
        renderFrame(0);
        stopLoop();
        return;
      }
      if (!rafId) {
        lastTickTime = 0;
        rafId = requestAnimationFrame(stepAnimation);
      }
    }

    function syncTargetFromScroll() {
      if (reducedMotion) {
        targetFrame = 0;
        currentFrame = 0;
        renderFrame(0);
        return;
      }
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      targetFrame = progress * Math.max(0, totalFrames - 1);
      scheduleRender();
    }

    async function warmAnchors() {
      if (!decoder || destroyed || reducedMotion) return;
      for (let i = ANCHOR_STEP; i < totalFrames && !destroyed && !reducedMotion; i += ANCHOR_STEP) {
        if (anchorCache.has(i)) continue;
        // Yield briefly to avoid blocking active scroll decoding
        await new Promise((resolve) => setTimeout(resolve, 16));
        if (destroyed || isDecoding) continue;
        try {
          await decodeFrame(i, true);
        } catch {
          // Ignore individual warm errors
        }
      }
    }

    async function initAtlasFallback() {
      try {
        const mod = await import('../assets/scroll-frames-atlas.webp');
        if (destroyed) return;
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (destroyed) return;
          atlasImage = img;
          totalFrames = ATLAS_FRAMES;
          syncTargetFromScroll();
          renderFrame(Math.round(currentFrame));
        };
        img.src = mod.default;
      } catch {
        // Ignore fallback load failure
      }
    }

    async function initDecoder() {
      updateCanvasSize();

      if (typeof window.ImageDecoder === 'function') {
        try {
          const response = await fetch(HERO_MEDIA.src);
          if (!response.ok) throw new Error('Failed to fetch animated WebP');
          const buffer = await response.arrayBuffer();
          if (destroyed) return;

          const instance = new window.ImageDecoder({
            data: buffer,
            type: 'image/webp',
          });
          await instance.tracks.ready;
          if (destroyed) {
            instance.close();
            return;
          }

          const count = instance.tracks.selectedTrack?.frameCount || 1;
          decoder = instance;
          totalFrames = count;

          // Decode frame 0 immediately as guaranteed baseline
          const first = await decodeFrame(0, true);
          if (first && !destroyed) {
            syncTargetFromScroll();
            if (Math.round(currentFrame) === 0) {
              drawBitmap(first);
              lastDrawnFrame = 0;
            }
          }

          warmAnchors();
          return;
        } catch {
          if (decoder) {
            decoder.close();
            decoder = null;
          }
        }
      }

      await initAtlasFallback();
    }

    function handleResize() {
      updateCanvasSize();
      syncTargetFromScroll();
      renderFrame(Math.round(currentFrame));
    }

    function handleMotionChange(event) {
      reducedMotion = event.matches;
      lastDrawnFrame = -1;
      syncTargetFromScroll();
    }

    initDecoder();

    window.addEventListener('scroll', syncTargetFromScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    let bodyObserver;
    if (typeof ResizeObserver === 'function') {
      bodyObserver = new ResizeObserver(syncTargetFromScroll);
      bodyObserver.observe(document.body);
    }

    return () => {
      destroyed = true;
      stopLoop();
      window.removeEventListener('scroll', syncTargetFromScroll);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
      if (bodyObserver) bodyObserver.disconnect();
      if (decoder) {
        decoder.close();
        decoder = null;
      }
      for (const bmp of anchorCache.values()) bmp.close();
      for (const bmp of lruCache.values()) bmp.close();
      anchorCache.clear();
      lruCache.clear();
    };
  }, []);

  return <canvas ref={canvasRef} className="global-scroll-canvas" aria-hidden="true" />;
}
