#!/bin/bash
# Render PDFs to PNG page images for visual inspection (diagrams, graphs, tables).
set -u
ROOT="/Users/ayushman/02-Resources/Bioengineering/Content"
OUT="$ROOT/.work/render"
mkdir -p "$OUT"
render_pdf () {
  local pdf="$1" name="$2" dpi="${3:-110}"
  local d="$OUT/$name"
  mkdir -p "$d"
  pdftoppm -png -r "$dpi" "$pdf" "$d/p" 2>/dev/null
  echo "$name: $(ls "$d" 2>/dev/null | wc -l) pages"
}
render_pdf "$ROOT/BIO1_with_comments - Copy.pdf" bio1 100
render_pdf "$ROOT/BIO_02.pdf" bio2 100
render_pdf "$ROOT/BIO03.pdf" bio3 100
render_pdf "$ROOT/BIO6 - AI and big data in biology_2026_Fall.pdf" bio6 100
render_pdf "$ROOT/Bioengineering_Blueprint.pdf" blueprint 90
render_pdf "$ROOT/27020 Bioengineering instructions project work Spring 2026.pdf" project 110
render_pdf "$ROOT/Exercises_BIO1_Autumn2026.pdf" ex1 130
render_pdf "$ROOT/Exercises_BIO2_Autumn2026.pdf" ex2 130
render_pdf "$ROOT/Exercises_BIO3_Autumn2026.pdf" ex3 130
render_pdf "$ROOT/Exercises_BIO5_Microbiology_Autumn2026.pdf" ex5 130
