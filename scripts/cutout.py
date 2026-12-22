#!/usr/bin/env python3
"""Remove uniform studio backdrop from generated ice cream renders into crisp transparent PNGs."""
import sys
import cv2
import numpy as np
from pathlib import Path


def make_cutout(
    src_path: str,
    dst_path: str,
    low_thresh: float = 14.0,
    high_thresh: float = 30.0,
    border_only: bool = True,
):
    img_bgr = cv2.imread(src_path, cv2.IMREAD_COLOR)
    if img_bgr is None:
        raise FileNotFoundError(src_path)

    h, w = img_bgr.shape[:2]
    pad = max(12, min(h, w) // 40)
    samples = np.concatenate([
        img_bgr[:pad, :pad].reshape(-1, 3),
        img_bgr[:pad, -pad:].reshape(-1, 3),
        img_bgr[-pad:, :pad].reshape(-1, 3),
        img_bgr[-pad:, -pad:].reshape(-1, 3),
    ], axis=0)
    bg_color = np.median(samples, axis=0).astype(np.float32)

    img_lab = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)
    bg_lab = cv2.cvtColor(np.uint8([[bg_color]]), cv2.COLOR_BGR2LAB).astype(np.float32)[0, 0]

    # Full unweighted perceptual Lab distance so dark/yellow highlights keep strong separation
    dist = np.sqrt(np.sum((img_lab - bg_lab) ** 2, axis=2))

    # Flood-fill strictly from image borders using tight color similarity
    sure_bg = (dist < high_thresh).astype(np.uint8)
    mask = np.zeros((h + 2, w + 2), np.uint8)
    border_bg = sure_bg.copy()
    for sx, sy in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
        if border_bg[sy, sx] == 1:
            cv2.floodFill(border_bg, mask, (sx, sy), 2)
    reachable_bg = (border_bg == 2).astype(np.float32)

    ramp = np.clip((dist - low_thresh) / max(high_thresh - low_thresh, 1e-3), 0.0, 1.0)
    if border_only:
        final_alpha = np.where(reachable_bg > 0.5, ramp, 1.0)
    else:
        pocket_bg = (dist < low_thresh * 0.9).astype(np.float32)
        final_alpha = np.where(np.maximum(reachable_bg, pocket_bg) > 0.5, ramp, 1.0)

    # Remove tiny isolated dust specks
    binary = (final_alpha > 0.25).astype(np.uint8)
    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(binary, connectivity=8)
    for lbl in range(1, num_labels):
        if stats[lbl, cv2.CC_STAT_AREA] < 35:
            final_alpha[labels == lbl] = 0.0

    # Subtle edge anti-aliasing
    final_alpha = cv2.GaussianBlur(final_alpha, (3, 3), 0.55)

    out_bgra = np.dstack([
        img_bgr,
        np.clip(final_alpha * 255.0, 0, 255).astype(np.uint8),
    ])

    ys, xs = np.where(out_bgra[..., 3] > 20)
    if len(ys) > 0 and len(xs) > 0:
        pad_px = 28
        y0 = max(0, int(ys.min()) - pad_px)
        y1 = min(h, int(ys.max()) + pad_px)
        x0 = max(0, int(xs.min()) - pad_px)
        x1 = min(w, int(xs.max()) + pad_px)
        out_bgra = out_bgra[y0:y1, x0:x1]

    Path(dst_path).parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(dst_path, out_bgra)
    print(f"Saved {dst_path} ({out_bgra.shape[1]}x{out_bgra.shape[0]}) | bg_bgr={bg_color.round(1)}")


if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    low = float(sys.argv[3]) if len(sys.argv) > 3 else 14.0
    high = float(sys.argv[4]) if len(sys.argv) > 4 else 30.0
    make_cutout(src, dst, low, high, border_only=True)
