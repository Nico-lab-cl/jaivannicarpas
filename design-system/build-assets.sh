#!/usr/bin/env bash
# Populates design-system/assets/ from the original Jaivani photo archive.
#
# The Claude Design project holds a 46-photo sample chosen by hand out of the
# 2023/ per-client folders. Those exact frames cannot be pulled back down through
# the design MCP (binary payloads), so this script re-derives the set from the
# SAME client folders: for each design-system filename it takes the Nth photo of
# that client's own directory. Client, comuna and year therefore stay correct;
# only the specific frame may differ from the one picked in the design project.
# Swap any individual file freely — nothing else depends on which frame it is.
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/design-system/assets"
mkdir -p "$OUT/photos" "$OUT/logo"

# --- photos: <target-prefix>|<source folder under 2023/>|<how many> ---
MAP="
dpworld|Carpa DP World|3
cementos|Carpa Cementos San Juan|2
armada|Carpa Capitanía Armada de chile Algarrobo_|2
bordecostero|Carpa Inauguración Paseo Borde Costero Norte|2
municipalidad|Carpa Sede Municipalidad San Antonio_|2
dideco|Carpa DIDECO Cartagena_|2
cft|Carpa Instituto CFT|3
tunquen|Carpa Tunquen Matrimonio|3
santamaria|Carpa Santa María Del Mar|2
huertos|Carpa Huertos de Chile|2
leyda|Carpa Viña Leyda En San Juan (desde el 2015 que instalamos ahí)|3
fundoleyda|Carpa Fundo Leyda_|2
cata|Carpa Cata De Vinos Plaza de las Flores|2
pista|Pista de Baile Algarrobo_|2
"

copied=0; missing=0

while IFS='|' read -r prefix folder count; do
  [ -z "${prefix:-}" ] && continue
  src="$ROOT/2023/$folder"
  if [ ! -d "$src" ]; then
    echo "MISSING FOLDER: $folder"; missing=$((missing+1)); continue
  fi
  i=1
  # shellcheck disable=SC2012
  ls "$src" | grep -iE '\.(jpe?g|png)$' | sort | head -n "$count" | while read -r f; do
    cp "$src/$f" "$OUT/photos/${prefix}-${i}.jpg"
    i=$((i+1))
  done
  copied=$((copied+count))
done <<< "$MAP"

# --- general event set + panoramics ---
i=1
ls "$ROOT/Mejores Fotos" | grep -iE '\.(jpe?g|png)$' | sort | head -n 10 | while read -r f; do
  cp "$ROOT/Mejores Fotos/$f" "$OUT/photos/evento-${i}.jpg"; i=$((i+1))
done
i=1
ls "$ROOT/Panorámico_" | grep -iE '\.(jpe?g|png)$' | sort | head -n 4 | while read -r f; do
  cp "$ROOT/Panorámico_/$f" "$OUT/photos/pano-${i}.jpg"; i=$((i+1))
done

# --- logos: real brand files, straight from the brand folder ---
L="$ROOT/JAIVANNI LOGO"
cp "$L/Jm_color.png"  "$OUT/logo/Jm_color.png"  2>/dev/null
cp "$L/Jm_blanco.png" "$OUT/logo/Jm_blanco.png" 2>/dev/null
cp "$L/Jm_negro.png"  "$OUT/logo/Jm_negro.png"  2>/dev/null
cp "$L/Ji_blanco.png" "$OUT/logo/Ji_blanco.png" 2>/dev/null
cp "$L/Ji_negro.png"  "$OUT/logo/Ji_negro.png"  2>/dev/null
# Ji_color.png does not exist as a full-size file in the brand folder; the only
# colour version of the reduction icon on disk is the thumbnail.
cp "$L/thumbnail_Ji_color.png" "$OUT/logo/Ji_color.png" 2>/dev/null

echo "photos: $(ls "$OUT/photos" | wc -l) files"
echo "logos:  $(ls "$OUT/logo" | wc -l) files"
[ "$missing" -gt 0 ] && echo "warning: $missing source folders not found"
exit 0
