#!/usr/bin/env python3
"""Render the COLDFRONT After-Effects-style launch film using Pillow + NumPy + FFmpeg."""
import math
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 720
FPS = 30
ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "public" / "images"
OUT_MP4 = ROOT / "public" / "videos" / "coldfront-showcase.mp4"
OUT_POSTER = ROOT / "public" / "videos" / "coldfront-poster.jpg"

FONT_DISPLAY = "/System/Library/Fonts/Supplemental/Impact.ttf"
FONT_SANS = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"

BEATS = [
    ("whiteout.png", (221, 227, 234), (255, 255, 255), (16, 24, 40), "WHITE", "OUT", "-16°C"),
    ("monsoon.png", (130, 179, 119), (235, 250, 230), (15, 36, 17), "MON", "SOON", "-11°C"),
    ("golden-hour.png", (193, 140, 67), (255, 242, 200), (35, 20, 5), "GOLDEN", "HOUR", "-10°C"),
    ("sunbreak.png", (210, 186, 111), (255, 252, 230), (30, 25, 7), "SUN", "BREAK", "-14°C"),
    ("thunderstorm.png", (31, 23, 117), (150, 138, 255), (245, 243, 255), "THUNDER", "STORM", "-12°C"),
    ("black-ice.png", (18, 20, 26), (95, 102, 120), (244, 244, 245), "BLACK", "ICE", "-18°C"),
]

BEAT_FRAMES = 44       # ~1.47s per forecast beat
FINALE_FRAMES = 86     # ~2.87s grand finale lineup
TOTAL_FRAMES = len(BEATS) * BEAT_FRAMES + FINALE_FRAMES  # 350 frames (~11.7s)


def make_radial_bg(center_rgb, edge_rgb, cx=0.5, cy=0.5, radius=0.65) -> Image.Image:
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx / W - cx) / radius
    ny = (yy / H - cy) / (radius * 0.85)
    d = np.clip(np.sqrt(nx * nx + ny * ny), 0.0, 1.0)[..., None]
    d = d * d * (3.0 - 2.0 * d)  # smoothstep
    c = np.array(center_rgb, dtype=np.float32)
    e = np.array(edge_rgb, dtype=np.float32)
    rgb = np.clip(c * (1.0 - d) + e * d, 0, 255).astype(np.uint8)
    return Image.fromarray(rgb, "RGB").convert("RGBA")


def ease_out_cubic(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return 1.0 - (1.0 - t) ** 3


def ease_out_back(t: float) -> float:
    t = max(0.0, min(1.0, t))
    c1 = 1.70158
    c3 = c1 + 1.0
    return 1.0 + c3 * ((t - 1.0) ** 3) + c1 * ((t - 1.0) ** 2)


def load_cones():
    cones = {}
    for fname, *_ in BEATS:
        im = Image.open(IMG_DIR / fname).convert("RGBA")
        # Harden interior alpha (>150 -> 255) so backdrop never bleeds into bright scoops!
        arr = np.array(im)
        a = arr[..., 3]
        a = np.where(a > 150, 255, a).astype(np.uint8)
        arr[..., 3] = a
        im = Image.fromarray(arr, "RGBA")
        target_h = 560
        ratio = target_h / im.height
        im = im.resize((int(im.width * ratio), target_h), Image.Resampling.LANCZOS)
        cones[fname] = im
    return cones


def draw_beat_frame(bg_cache: dict, beat_idx: int, t: float, cones: dict, f_big, f_med, f_small) -> Image.Image:
    fname, bg, word_col, ink, w_top, w_bot, temp = BEATS[beat_idx]
    canvas = bg_cache[beat_idx].copy()
    draw = ImageDraw.Draw(canvas, "RGBA")

    # Kinetic opposite-gliding giant wordmark
    slide = (1.0 - ease_out_cubic(min(1.0, t * 2.2))) * 180.0 - max(0.0, t - 0.65) * 140.0
    alpha_w = int(115 * min(1.0, t * 3.5))
    w_rgba = (*word_col, alpha_w)

    tb1 = draw.textbbox((0, 0), w_top, font=f_big)
    tw1, th1 = tb1[2] - tb1[0], tb1[3] - tb1[1]
    draw.text((W // 2 - tw1 // 2 - slide, H // 2 - th1 - 8), w_top, font=f_big, fill=w_rgba)

    tb2 = draw.textbbox((0, 0), w_bot, font=f_big)
    tw2, _ = tb2[2] - tb2[0], tb2[3] - tb2[1]
    draw.text((W // 2 - tw2 // 2 + slide, H // 2 - 12), w_bot, font=f_big, fill=w_rgba)

    # Cone spring pop-out entrance + gentle continuous rotation
    pop = ease_out_back(min(1.0, t * 1.9))
    scale = 0.64 + 0.40 * pop + (t * 0.04)
    rot = math.sin(t * math.pi * 1.2) * 4.5 - (1.0 - ease_out_cubic(min(1.0, t * 2.0))) * 13.0
    cone = cones[fname]
    nw = max(1, int(cone.width * scale))
    nh = max(1, int(cone.height * scale))
    c_img = cone.resize((nw, nh), Image.Resampling.BILINEAR).rotate(rot, expand=True, resample=Image.Resampling.BICUBIC)
    cx = W // 2 - c_img.width // 2
    cy = H // 2 - c_img.height // 2 + int((1.0 - ease_out_cubic(min(1.0, t * 2.2))) * 58)
    canvas.alpha_composite(c_img, (cx, cy))

    # Minimal corner telemetry
    draw.text((54, 42), f"FORECAST 0{beat_idx + 1} / 06", font=f_small, fill=(*ink, int(165 * min(1.0, t * 3.0))))
    draw.text((W - 140, 38), temp, font=f_med, fill=(*ink, int(225 * min(1.0, t * 3.0))))

    if beat_idx == 4 and t < 0.14:
        flash_a = int(170 * (1.0 - t / 0.14))
        draw.rectangle([0, 0, W, H], fill=(220, 210, 255, flash_a))
    return canvas


def draw_finale_frame(finale_bg: Image.Image, t: float, cones: dict, f_title, f_small) -> Image.Image:
    canvas = finale_bg.copy()
    draw = ImageDraw.Draw(canvas, "RGBA")

    enter = ease_out_back(min(1.0, t * 1.45))
    positions = [-430, -258, -86, 86, 258, 430]
    scales = [0.46, 0.52, 0.58, 0.58, 0.52, 0.46]
    angles = [-11, -6, -2.5, 2.5, 6, 11]

    for i, (fname, *_) in enumerate(BEATS):
        cone = cones[fname]
        s = scales[i] * (0.68 + 0.32 * enter)
        nw, nh = max(1, int(cone.width * s)), max(1, int(cone.height * s))
        rot = angles[i] * enter + math.sin(t * 2.4 + i) * 1.1
        c_img = cone.resize((nw, nh), Image.Resampling.BILINEAR).rotate(rot, expand=True, resample=Image.Resampling.BICUBIC)
        px = W // 2 + int(positions[i] * enter) - c_img.width // 2
        py = H // 2 + 108 - c_img.height // 2 + int((1.0 - enter) * 110)
        canvas.alpha_composite(c_img, (px, py))

    title_a = int(255 * ease_out_cubic(min(1.0, t * 2.4)))
    y_off = int((1.0 - ease_out_cubic(min(1.0, t * 2.0))) * 26)
    tb = draw.textbbox((0, 0), "COLDFRONT", font=f_title)
    tw = tb[2] - tb[0]
    draw.text((W // 2 - tw // 2, 46 + y_off), "COLDFRONT", font=f_title, fill=(245, 243, 255, title_a))

    sub = "SIX SUB-ZERO FORECASTS  ·  STACK YOUR WEATHER"
    sb = draw.textbbox((0, 0), sub, font=f_small)
    sw = sb[2] - sb[0]
    draw.text((W // 2 - sw // 2, 182 + y_off), sub, font=f_small, fill=(190, 172, 255, title_a))

    return canvas.convert("RGB")


def render():
    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)
    cones = load_cones()
    bg_cache = {}
    for i, (_, bg, *_) in enumerate(BEATS):
        center = (min(255, bg[0] + 42), min(255, bg[1] + 42), min(255, bg[2] + 42))
        edge = (max(0, bg[0] - 26), max(0, bg[1] - 26), max(0, bg[2] - 26))
        bg_cache[i] = make_radial_bg(center, edge, radius=0.68)

    finale_bg = make_radial_bg((58, 42, 145), (12, 8, 28), cy=0.58, radius=0.82)

    f_big = ImageFont.truetype(FONT_DISPLAY, 235)
    f_title = ImageFont.truetype(FONT_DISPLAY, 112)
    f_med = ImageFont.truetype(FONT_DISPLAY, 40)
    f_small = ImageFont.truetype(FONT_SANS, 18)

    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-",
        "-c:v", "libx264", "-preset", "fast", "-crf", "20",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        str(OUT_MP4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)

    for frame_idx in range(TOTAL_FRAMES):
        if frame_idx < len(BEATS) * BEAT_FRAMES:
            beat_idx = frame_idx // BEAT_FRAMES
            local_f = frame_idx % BEAT_FRAMES
            t = local_f / float(BEAT_FRAMES)
            base = draw_beat_frame(bg_cache, beat_idx, t, cones, f_big, f_med, f_small)

            if beat_idx > 0 and local_f < 8:
                prev = draw_beat_frame(bg_cache, beat_idx - 1, 0.99, cones, f_big, f_med, f_small)
                wp = ease_out_cubic(local_f / 8.0)
                mask = Image.new("L", (W, H), 0)
                md = ImageDraw.Draw(mask)
                x_edge = int(wp * (W + 240)) - 120
                poly = [(0, 0), (x_edge + 70, 0), (x_edge - 70, H), (0, H)]
                md.polygon(poly, fill=255)
                frame = Image.composite(base, prev, mask).convert("RGB")
            else:
                frame = base.convert("RGB")
        else:
            ft = (frame_idx - len(BEATS) * BEAT_FRAMES) / float(FINALE_FRAMES)
            frame = draw_finale_frame(finale_bg, ft, cones, f_title, f_small)
            if frame_idx == len(BEATS) * BEAT_FRAMES + 55:
                frame.save(OUT_POSTER, quality=92)

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    stderr = proc.stderr.read().decode("utf-8", errors="ignore")
    proc.wait()
    if proc.returncode != 0:
        print(stderr[-800:])
        raise RuntimeError(f"ffmpeg failed with {proc.returncode}")
    print(f"Rendered {OUT_MP4} ({TOTAL_FRAMES} frames, {TOTAL_FRAMES/FPS:.1f}s)")


if __name__ == "__main__":
    render()
