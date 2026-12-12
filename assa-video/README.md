# Video recap: almuerzo navideño ASSA 2026

Vertical 1080×1920 video, 85 s, for Reels / TikTok / Stories.

- `remotion/` – Remotion project (edit list in `src/timeline.ts`, graphics in `src/Overlays.tsx`, subtitles in `src/Captions.tsx`).
  - Composition `ConVoz`: ElevenLabs narration + subtitles.
  - Composition `SinVoz`: same edit without narration, so it can be narrated by hand.
- `tools/make_captions.py` – builds `remotion/src/captions.ts` from the ElevenLabs word timings.
- Media (clips, voice, music, renders) is not in git: see `.gitignore`.

Render:
```
cd remotion
npx remotion render ConVoz ../out/ASSA_navidad_CON_voz.mp4 --codec=h264 --crf=18
npx remotion render SinVoz ../out/ASSA_navidad_SIN_voz.mp4 --codec=h264 --crf=18
```
Clips are pre-converted with ffmpeg: `scale=1080:1920:flags=lanczos,fps=30`, x264 crf 17.
