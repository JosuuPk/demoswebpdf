#!/usr/bin/env python3
"""Transcribe TU voz y saca los tiempos REALES de cada palabra para los subtítulos.

Uso:  python3 herramientas/transcribir.py public/voz/video01.wav planes/video01.json
Mete el resultado en "subtitulos" del plan (y quita "borrador").

Motores (usa el primero que funcione):
  1. local  : faster-whisper (gratis; necesita poder descargar el modelo de huggingface.co)
  2. openai : whisper-1 por la API (necesita créditos en la cuenta)
Si ninguno sirve: Claude puede transcribir con la herramienta de ElevenLabs y pasar las
palabras a este mismo formato, o se sube SIN subtítulos y se usan los automáticos de CapCut/TikTok.
NUNCA inventar tiempos estimados: se desfasan de la voz.
"""
import json, os, subprocess, sys, tempfile, urllib.request

def local(audio):
    from faster_whisper import WhisperModel
    m = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = m.transcribe(audio, language="es", word_timestamps=True, vad_filter=True)
    return [{"p": w.word.strip(), "i": round(w.start, 2), "f": round(w.end, 2)} for s in segs for w in s.words]

def openai(audio):
    tmp = tempfile.mktemp(suffix=".mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", audio, "-ac", "1", "-ar", "16000", "-b:a", "48k", tmp], check=True)
    out = subprocess.run(["curl", "-s", "https://api.openai.com/v1/audio/transcriptions",
        "-H", f"Authorization: Bearer {os.environ.get('OPENAI_API_KEY', 'proxy')}",
        "-F", "model=whisper-1", "-F", f"file=@{tmp}", "-F", "language=es",
        "-F", "response_format=verbose_json", "-F", "timestamp_granularities[]=word"], capture_output=True, text=True).stdout
    d = json.loads(out)
    if "words" not in d: raise RuntimeError(d.get("error", d))
    return [{"p": w["word"], "i": round(w["start"], 2), "f": round(w["end"], 2)} for w in d["words"]]

def main():
    audio, plan = sys.argv[1], sys.argv[2]
    palabras, err = None, []
    for motor in (local, openai):
        try:
            palabras = motor(audio); print(f"motor: {motor.__name__}"); break
        except Exception as e:
            err.append(f"{motor.__name__}: {e}")
    if not palabras:
        sys.exit("No se pudo transcribir:\n  " + "\n  ".join(err))
    p = json.load(open(plan))
    p["subtitulos"] = palabras
    json.dump(p, open(plan, "w"), ensure_ascii=False, indent=2)
    print(f"{len(palabras)} palabras → {plan}. Duración de la voz: {palabras[-1]['f']}s")
    print("Ajusta los 'dur' de las escenas para que sumen eso (mira dónde cae cada frase).")

if __name__ == "__main__":
    main()
