#!/usr/bin/env python3
"""Render the COLDFRONT 1080p HD UGC + Street-Editorial Brand Film ('Taste The Shift')."""
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080
FPS = 30
ROOT = Path(__file__).resolve().parent.parent
UGC_DIR = ROOT / "public" / "images" / "ugc"
OUT_MP4 = ROOT / "public" / "videos" / "coldfront-ugc-film.mp4"
OUT_POSTER = ROOT / "public" / "videos" / "coldfront-ugc-poster.jpg"

FONT_DISPLAY = "/System/Library/Fonts/Supplemental/Impact.ttf"
FONT_SANS = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"

SCENES = [
    # (filename, duration_sec, zoom_start, zoom_end, pan_x_start, pan_x_end, eyebrow, title)
    ("scene-1-scoop.jpg",   3.2, 1.02, 1.12, -0.02, 0.02, "01 · TEXTURE", "THE SCOOP."),
    ("scene-2-pour.jpg",    3.2, 1.10, 1.02, 0.02, -0.01, "02 · GOLDEN HOUR", "THE POUR."),
    ("scene-3-street.jpg",  3.2, 1.02, 1.11, -0.01, 0.02, "03 · ON THE STREET", "THE CRUNCH."),
    ("scene-4-counter.jpg", 3.2, 1.09, 1.02, 0.01, -0.02, "04 · AFTER DARK", "THE CHILL."),
    ("scene-5-rooftop.jpg", 4.0, 1.03, 1.12, 0.0,   0.0,  "COLDFRONT", "TASTE THE SHIFT."),
]

XFADE_FRAMES = 14  # ~0.47s silky cross-dissolve


def ease_in_out(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def crop_ken_burns(src: Image.Image, zoom: float, pan_x: float) -> Image.Image:
    sw, sh = src.size
    crop_w = sw / zoom
    crop_h = sh / zoom
    cx = sw / 2.0 + pan_x * sw
    cy = sh / 2.0
    x0 = max(0.0, min(sw - crop_w, cx - crop_w / 2.0))
    y0 = max(0.0, min(sh - crop_h, cy - crop_h / 2.0))
    cropped = src.crop((x0, y0, x0 + crop_w, y0 + crop_h))
    return cropped.resize((W, H), Image.Resampling.BILINEAR)


def draw_editorial_overlay(frame: Image.Image, eyebrow: str, title: str, t: float, is_finale: bool, f_disp, f_big, f_small):
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay, "RGBA")

    # Subtle bottom cinema vignette for crisp white typography contrast
    for step in range(18):
        y = int(H - (18 - step) * 20)
        a = int((step / 18.0) * 145)
        d.rectangle([0, y, W, y + 22], fill=(8, 6, 16, a))

    # Ultra-subtle top cinema bar tint
    d.rectangle([0, 0, W, 38], fill=(0, 0, 0, 120))
    d.rectangle([0, H - 38, W, H], fill=(0, 0, 0, 120))

    # Smooth fade in/out for text
    fade_in = ease_in_out(min(1.0, t / 0.22))
    fade_out = 1.0 if is_finale else ease_in_out(min(1.0, (1.0 - t) / 0.18))
    alpha = int(255 * min(fade_in, fade_out))
    lift = int((1.0 - fade_in) * 22)

    if is_finale:
        # Bold centered end-card lockup placed cleanly above the twilight rooftop scoops
        tb = d.textbbox((0, 0), "COLDFRONT", font=f_big)
        tw = tb[2] - tb[0]
        d.text((W // 2 - tw // 2, 48 + lift), "COLDFRONT", font=f_big, fill=(255, 255, 255, alpha))
        sub = "TASTE THE SHIFT  ·  SIX SUB-ZERO FORECASTS"
        sb = d.textbbox((0, 0), sub, font=f_small)
        sw = sb[2] - sb[0]
        d.text((W // 2 - sw // 2, 196 + lift), sub, font=f_small, fill=(255, 255, 255, int(alpha * 0.92)))
    else:
        # Minimal Pinterest/editorial lower-left title
        d.text((92, H - 208 + lift), eyebrow, font=f_small, fill=(255, 255, 255, int(alpha * 0.78)))
        d.text((88, H - 172 + lift), title, font=f_disp, fill=(255, 255, 255, alpha))

    return Image.alpha_composite(frame.convert("RGBA"), overlay).convert("RGB")


def render():
    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)
    imgs = []
    for fname, *_ in SCENES:
        im = Image.open(UGC_DIR / fname).convert("RGB")
        # Ensure exact 16:9 high-res canvas source slightly larger than 1080p for crisp zoom
        if im.width < 2200:
            ratio = 2200 / im.width
            im = im.resize((2200, int(im.height * ratio)), Image.Resampling.LANCZOS)
        imgs.append(im)

    f_disp = ImageFont.truetype(FONT_DISPLAY, 98)
    f_big = ImageFont.truetype(FONT_DISPLAY, 148)
    f_small = ImageFont.truetype(FONT_SANS, 24)

    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-",
        "-c:v", "libx264", "-preset", "fast", "-crf", "19",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        str(OUT_MP4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)

    # Pre-save crisp poster frame (Scene 3 street editorial or Scene 5 rooftop)
    poster_img = crop_ken_burns(imgs[2], 1.05, 0.0)
    poster_img.save(OUT_POSTER, quality=92)

    prev_tail = []
    total_written = 0

    for idx, (fname, dur, z0, z1, px0, px1, eyebrow, title) in enumerate(SCENES):
        n_frames = int(dur * FPS)
        is_finale = idx == len(SCENES) - 1
        src = imgs[idx]
        scene_frames = []

        for f in range(n_frames):
            t = f / max(1, n_frames - 1)
            e = ease_in_out(t)
            zoom = z0 + (z1 - z0) * e
            px = px0 + (px1 - px0) * e
            frame = crop_ken_burns(src, zoom, px)
            frame = draw_editorial_overlay(frame, eyebrow, title, t, is_finale, f_disp, f_big, f_small)
            scene_frames.append(frame)

        # Blend overlap with previous scene's tail
        if idx > 0 and prev_tail:
            for k in range(XFADE_FRAMES):
                blend = ease_in_out(k / float(XFADE_FRAMES))
                blended = Image.blend(prev_tail[k], scene_frames[k], blend)
                proc.stdin.write(blended.tobytes())
                total_written += 1
            start_body = XFADE_FRAMES
        else:
            start_body = 0

        end_body = len(scene_frames) - (XFADE_FRAMES if not is_finale else 0)
        for k in range(start_body, end_body):
            proc.stdin.write(scene_frames[k].tobytes())
            total_written += 1

        prev_tail = scene_frames[end_body:] if not is_finale else []

    proc.stdin.close()
    stderr = proc.stderr.read().decode("utf-8", errors="ignore")
    proc.wait()
    if proc.returncode != 0:
        print(stderr[-800:])
        raise RuntimeError(f"ffmpeg failed with {proc.returncode}")
    print(f"Rendered {OUT_MP4} ({total_written} frames, {total_written/FPS:.1f}s, {W}x{H})")


if __name__ == "__main__":
    render()
