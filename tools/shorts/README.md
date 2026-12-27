# Shorts de historias bíblicas

Videos verticales (1080×1920, 30 fps) en caricatura: personajes 2D sobre escenarios 3D, con voz,
subtítulos, música y efectos. No forman parte del sitio; se hacen con estas herramientas.

```
bash montar.sh david-y-goliat                 # video completo en david-y-goliat/salida/
bash hoja.sh david-y-goliat 0.5,12.4,31.9     # hoja con cuadros de prueba
```

Requisitos: Node 20+, Python 3 con numpy, ffmpeg y Chrome o Chromium (`CHROME=/ruta` si no aparece).

## Qué hay en cada lugar

| Archivo | Para qué |
| --- | --- |
| `motor/char.js` | Dibujo de personajes: poses, sombreros, objetos en la mano (`props`) |
| `motor/kit.js` | Piezas 3D, luz, cámara, rótulos, sellos y subtítulos |
| `motor/sonido.py` | Sonidos sintetizados y mezcla final |
| `palabras.py` | Recorta silencios, acelera la voz y calcula los subtítulos |
| `<historia>/guion.txt` | Guion con las indicaciones de voz entre corchetes |
| `<historia>/voz.mp3` | Voz tal como salió de ElevenLabs |
| `<historia>/palabras.txt` | `palabra inicio fin\|…`, en segundos de `voz.mp3` |
| `<historia>/escenas.js` | Reparto (`SP`), escenarios (`sets`), orden (`SH`) y palabras en amarillo (`claves`) |
| `<historia>/sonidos.py` | Efectos y música de la historia |

## Otra historia

1. Copia la carpeta `david-y-goliat` con el nombre de la nueva y cambia el guion. Los diálogos bíblicos van
   como en la Reina-Valera 1960. Unas 100 palabras dan medio minuto.
2. Genera la voz: ElevenLabs, «Mateo Aragon» (`vPrtQbTwtAoP87VnQmID`), modelo `eleven_v4`. Cuesta cerca de
   un crédito por carácter. El resultado ya trae los tiempos de cada palabra para `palabras.txt`.
3. Cambia `escenas.js` y `sonidos.py`. **Todos los tiempos son segundos de `voz.mp3`**, no del video final.
4. Revisa cuadros con `hoja.sh` antes de `montar.sh`.

El plan gratis de ElevenLabs no permite uso comercial.
