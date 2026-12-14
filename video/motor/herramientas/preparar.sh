#!/usr/bin/env bash
# Prepara tus grabaciones del celular para el motor.
#   Clips:  herramientas/preparar.sh clip  entrada.mp4  public/tomas/t01.mp4
#   Voz:    herramientas/preparar.sh voz   nota.m4a     public/voz/video01.wav
set -euo pipefail
modo=$1; ent=$2; sal=$3
mkdir -p "$(dirname "$sal")"
case $modo in
  clip)
    # Vertical 1080x1920, 30 fps constantes (los celulares graban con fps variable), sin audio.
    ffmpeg -v error -y -i "$ent" -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p" \
      -c:v libx264 -crf 18 -preset medium -an "$sal" ;;
  voz)
    # Micro barato: corta graves de ruido, quita siseo, comprime suave y deja el volumen estándar de redes (-14 LUFS).
    ffmpeg -v error -y -i "$ent" -af "highpass=f=80,lowpass=f=12000,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=9" \
      -ar 48000 -ac 1 "$sal" ;;
  *) echo "modo: clip | voz"; exit 1 ;;
esac
echo "listo → $sal"
