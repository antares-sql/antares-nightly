#!/usr/bin/env python3
# Inverts the colors of a macOS .icns icon in place, keeping transparency.
# Used to produce the "negative" Antares icon for nightly builds (ImageMagick
# cannot write .icns). Pillow reads the largest image in the file and writes
# back every standard size from it.
# Usage: python3 invert-icns.py icon.icns
import sys

from PIL import Image, ImageOps

for path in sys.argv[1:]:
   with Image.open(path) as icon:
      sizes = sorted(icon.info.get('sizes', []))
      image = icon.convert('RGBA')
   red, green, blue, alpha = image.split()
   inverted = ImageOps.invert(Image.merge('RGB', (red, green, blue)))
   Image.merge('RGBA', (*inverted.split(), alpha)).save(path, format='ICNS')
   print(f'inverted {path} ({image.width}x{image.height}, sizes in source: {sizes})')
