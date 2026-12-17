"""Build site WebP assets from the local originals. Run with Python and Pillow."""
import hashlib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'images-source'
DEST = ROOT / 'images'
ALIASES = {
    '강릉중앙시장': '강릉시장',
    '기와옥초당순두부': '기와옥초당순두부 강릉본점',
}
FORMATS = {'.jpg': 'JPEG', '.jpeg': 'JPEG', '.jfif': 'JPEG', '.png': 'PNG', '.webp': 'WEBP'}
SUFFIX = re.compile(r'(?:\s*\(\s*(\d+)\s*\)|[\s_.#·–—-]*(\d+))$')


def normalized(value):
    return ''.join(char for char in unicodedata.normalize('NFKC', value).casefold() if char.isalnum())


def read_places():
    code = """const fs = require('node:fs');
const code = fs.readFileSync('script.js', 'utf8');
const days = require('node:vm').runInNewContext(code.slice(code.indexOf('const days ='), code.indexOf('const packing =')) + '\\ndays');
console.log(JSON.stringify([...new Set(days.flatMap(day => day.stops.flatMap(stop =>
  stop.options?.length === 0 ? [] : stop.options?.length > 1 && stop.name.includes(' 또는 ')
    ? stop.options : stop.name.startsWith('강릉 크리스마스') ? [stop.name] : stop.options ?? [stop.name]
)))]));"""
    result = subprocess.check_output(['node', '-e', code], cwd=ROOT, encoding='utf-8')
    return json.loads(result)


def write_webp(image, path, maximum, quality):
    resized = image.copy()
    resized.thumbnail(maximum, Image.Resampling.LANCZOS)
    resized.save(path, 'WEBP', quality=quality, method=6)
    with Image.open(path) as output:
        output.load()
        if output.format != 'WEBP' or output.size != resized.size:
            raise ValueError(f'변환 결과 검증 실패: {path.name}')
    return resized.size


def main():
    places = read_places()
    lookup = {normalized(name): name for name in places}
    lookup.update({normalized(name): target for name, target in ALIASES.items() if target in places})
    listings = []
    unmatched = []
    damaged = []
    for path in sorted(SOURCE.rglob('*')):
        if not path.is_file() or path.suffix.lower() not in FORMATS:
            continue
        name = lookup.get(normalized(path.stem))
        suffix = SUFFIX.search(path.stem)
        if not name and suffix:
            name = lookup.get(normalized(path.stem[:suffix.start()]))
        if not name:
            unmatched.append(path.name)
        try:
            with Image.open(path) as original:
                if original.format not in FORMATS.values():
                    raise ValueError('지원하지 않는 이미지 형식')
                if original.format != FORMATS[path.suffix.lower()]:
                    print(f'확장자와 실제 형식이 다름: {path.name} ({original.format})')
                original.verify()
            with Image.open(path) as original:
                original.load()
        except (OSError, ValueError, SyntaxError, Image.DecompressionBombError) as error:
            damaged.append(f'{path.name}: {error}')
            continue
        if name:
            order = int(suffix.group(1) or suffix.group(2)) if suffix and normalized(path.stem) not in lookup else 0
            listings.append((name, order, path))

    DEST.mkdir(exist_ok=True)
    catalog = {}
    seen = set()
    files = set()
    for name, _, path in sorted(listings):
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if (name, digest) in seen:
            continue
        seen.add((name, digest))
        base = f'photo-{digest[:16]}'
        full = DEST / f'{base}.webp'
        thumb = DEST / f'{base}-thumb.webp'
        with Image.open(path) as original:
            oriented = ImageOps.exif_transpose(original)
            mode = 'RGBA' if 'A' in oriented.getbands() or 'transparency' in oriented.info else 'RGB'
            image = oriented.convert(mode)
            image.info.clear()
            width, height = write_webp(image, full, (1440, 1080), 79)
            if max(width, height) > 360:
                write_webp(image, thumb, (360, 360), 74)
            else:
                thumb = full
        files.update([full, thumb])
        catalog.setdefault(name, []).append({
            'src': f'images/{full.name}', 'thumb': f'images/{thumb.name}',
            'width': width, 'height': height,
        })
    for previous in DEST.glob('photo-*.webp'):
        if re.fullmatch(r'photo-[0-9a-f]{16}(?:-thumb)?\.webp', previous.name) and previous not in files:
            previous.unlink()

    (ROOT / 'photos.js').write_text(
        'const placePhotos = ' + json.dumps(catalog, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8'
    )
    print(json.dumps({
        'places': len(places), 'matched': len(catalog),
        'missing': [name for name in places if name not in catalog],
        'photos': sum(map(len, catalog.values())), 'unmatched': unmatched, 'damaged': damaged,
        'output_bytes': sum(path.stat().st_size for path in files),
    }, ensure_ascii=False, indent=2))
    return bool(damaged)


if __name__ == '__main__':
    raise SystemExit(main())
