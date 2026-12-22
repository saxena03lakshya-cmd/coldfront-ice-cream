# COLDFRONT — "Taste The Shift" (24s Video Campaign Script)

## Creative Direction
- **Format:** `24s / 5 SHOTS / 16:9 / 1920×1080 / 24fps`
- **Aesthetic:** Raw Pinterest slow-living × ASMR macro gelato × Copenhagen street editorial — completely distinct from the hero's floating studio cutouts.
- **Why this works:** The hero scroll stage shows the **product sculpture** (cones, metallic ribbons, weather colors). The moment scrolling finishes, the page flips straight into a **full-viewport (`100vw × 100svh`) human sensory world** — steel spades, warm pours, linen sleeves, cold vapor, and twilight rooftops.

## Reference Breakdown
1. **Pinterest Slow-Living:** Morning/afternoon window light on travertine stone, minimalist gold rings, cream linen cuffs, speckled ceramic bowls.
2. **TikTok / Instagram Reels ASMR:** Tight macro opening hook (`THE SCOOP.`) followed by hypnotic fluid pour (`THE POUR.`).
3. **High-Fashion Street & Lab Editorial:** Candid cobblestone café cone reveal (`THE CRUNCH.`) contrasting with a moody Tokyo/Milan concrete counter (`THE CHILL.`).
4. **Lifestyle Resolution:** Blue-hour rooftop cheers (`TASTE THE SHIFT.`) bringing **Thunderstorm** and **Golden Hour** back together.

## Shot Timeline

| Shot | Time | Lens | Motion | Input Still | Target Clip |
|---|---|---|---|---|---|
| 01 · The Scoop | `0:00–0:05` | 100mm Macro | Slow push-in | `public/images/ugc/scene-1-scoop.jpg` | `public/videos/shots/shot-01.mp4` |
| 02 · The Pour | `0:05–0:10` | 85mm Prime | Locked + upward breath | `public/images/ugc/scene-2-pour.jpg` | `public/videos/shots/shot-02.mp4` |
| 03 · The Crunch | `0:10–0:15` | 35mm Handheld | Organic walk sway | `public/images/ugc/scene-3-street.jpg` | `public/videos/shots/shot-03.mp4` |
| 04 · The Chill | `0:15–0:19` | 50mm Prime | Slow slider arc | `public/images/ugc/scene-4-counter.jpg` | `public/videos/shots/shot-04.mp4` |
| 05 · Taste The Shift | `0:19–0:24` | 50mm Prime | Slow pull-back | `public/images/ugc/scene-5-rooftop.jpg` | `public/videos/shots/shot-05.mp4` |

## Drop-In Real AI Video Integration
The full structured prompts for **Veo 3 / Gemini Video / Seedance 2.0 / Kling 4.0** live inside [`src/data/video-campaign.json`](../../src/data/video-campaign.json).

Once generated as real `.mp4` clips, drop them at:
- `public/videos/shots/shot-01.mp4`
- `public/videos/shots/shot-02.mp4`
- `public/videos/shots/shot-03.mp4`
- `public/videos/shots/shot-04.mp4`
- `public/videos/shots/shot-05.mp4`

`ChurnhouseSection.tsx` automatically detects and plays them edge-to-edge (`100vw × 100svh`) in exact sequence with **zero code changes**.
