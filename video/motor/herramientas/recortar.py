#!/usr/bin/env python3
"""Recorta a la persona de un clip (fondo transparente) para poner texto DETRÁS de ella.

Uso:  python3 herramientas/recortar.py public/tomas/t01.mp4 public/tomas/t01-persona.webm
En el plan:  { "tipo": "toma", "src": "tomas/t01.mp4", "persona": "tomas/t01-persona.webm", "subtitulo": "detras" }

Requisitos (una vez):  pip install ai-edge-litert opencv-python-headless
Funciona mejor con UNA persona, de frente o de medio cuerpo, y fondo que contraste.
Modelo: MediaPipe Selfie Segmentation (Apache 2.0), incluido en herramientas/modelos/.
"""
import os, subprocess, sys, tempfile
import cv2, numpy as np
from ai_edge_litert.interpreter import Interpreter

MODELO = os.path.join(os.path.dirname(__file__), "modelos", "selfie_segmentation.tflite")

def main():
    ent, sal = sys.argv[1], sys.argv[2]
    it = Interpreter(model_path=MODELO); it.allocate_tensors()
    i, o = it.get_input_details()[0], it.get_output_details()[0]
    mh, mw = i["shape"][1], i["shape"][2]
    cap = cv2.VideoCapture(ent)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    w, h = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    tmp = tempfile.mkdtemp()
    mascara_vid = os.path.join(tmp, "mascara.mp4")
    out = cv2.VideoWriter(mascara_vid, cv2.VideoWriter_fourcc(*"mp4v"), fps, (w, h), isColor=True)
    previa, n = None, 0
    while True:
        ok, fr = cap.read()
        if not ok: break
        x = cv2.resize(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB), (mw, mh)).astype("float32") / 255.0
        it.set_tensor(i["index"], x[None]); it.invoke()
        m = cv2.resize(it.get_tensor(o["index"])[0, ..., 0], (w, h))
        previa = m if previa is None else 0.6 * m + 0.4 * previa  # suaviza el parpadeo entre cuadros
        m = np.clip((previa - 0.35) / 0.3, 0, 1)                # bordes más firmes
        m = cv2.GaussianBlur(m, (0, 0), 2)                       # borde suave
        g = (m * 255).astype("uint8")
        out.write(cv2.merge([g, g, g])); n += 1
    out.release(); cap.release()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", ent, "-i", mascara_vid, "-filter_complex",
        "[1:v]format=gray[m];[0:v][m]alphamerge,format=yuva420p", "-an", "-c:v", "libvpx-vp9", "-b:v", "4M",
        "-auto-alt-ref", "0", sal], check=True)
    print(f"{n} cuadros → {sal}")

if __name__ == "__main__":
    main()
