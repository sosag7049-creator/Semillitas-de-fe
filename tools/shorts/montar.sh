#!/bin/bash
# Hace el video completo:  bash montar.sh <historia>   ->  <historia>/salida/<historia>.mp4
set -e
cd "$(dirname "$0")";h="${1%/}";O="$h/salida";n="$(nproc 2>/dev/null || echo 4)"
[ -d node_modules ] || npm install
python3 palabras.py "$h"
p=();for((i=0;i<n;i++));do node cuadros.mjs "$h" part $i $n & p+=($!);done
for x in "${p[@]}";do wait "$x";done
python3 "$h/sonidos.py" "$h"
N=$(python3 -c "import json;print(json.load(open('$O/data.json'))['n'])")
ffmpeg -v error -y -framerate 30 -i "$O/fr/%05d.jpg" -i "$O/mix.wav" -frames:v "$N" -c:v libx264 -crf 18 -pix_fmt yuv420p -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart -shortest "$O/$h.mp4"
