#!/bin/bash
# Saca cuadros de prueba y los junta en salida/hoja.jpg:  bash hoja.sh <historia> 0.5,3,12.4
set -e
cd "$(dirname "$0")";h="${1%/}";node cuadros.mjs "$h" stills "$2"
cd "$h/salida";tr ',' '\n' <<<"$2" | sed "s/.*/file 'st\/&.jpg'/" > st.txt;n=$(wc -l < st.txt)
ffmpeg -v error -y -f concat -safe 0 -i st.txt -vf "scale=300:-1,tile=7x$(((n+6)/7))" -frames:v 1 hoja.jpg
