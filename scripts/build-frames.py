"""Build independently addressable WebP frame sheets from the five silent clips."""
import json
from pathlib import Path
import subprocess as sp

root = Path(__file__).resolve().parents[1]
output = root / 'assets' / 'frames-v1'
output.mkdir(parents=True, exist_ok=True)
manifest = {}
for source in sorted((root / 'assets' / 'video').glob('*.mp4')):
    info = json.loads(sp.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,nb_frames', '-of', 'json', str(source)]))['streams'][0]
    width = 704 if source.stem == 'hero-kidney' else 512
    height = round(width * info['height'] / info['width'] / 2) * 2
    count = int(info['nb_frames'])
    sp.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source), '-an', '-vf', f'scale={width}:{height}:flags=lanczos,tile=4x2:padding=0:margin=0', '-c:v', 'libwebp', '-quality', '66', '-compression_level', '5', '-start_number', '0', str(output / f'{source.stem}-%02d.webp')], check=True)
    files = sorted(output.glob(f'{source.stem}-*.webp'))
    assert len(files) == (count + 7) // 8, (source, count, files)
    print(source.stem, count, len(files), sum(f.stat().st_size for f in files))
    manifest[source.stem] = {'width': width, 'height': height, 'count': count}
(output / 'manifest.json').write_text(json.dumps(manifest, separators=(',', ':')) + '\n')
