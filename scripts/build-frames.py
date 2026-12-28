"""Build independently addressable WebP frame sheets from the five silent clips."""
import json
from pathlib import Path
import subprocess as sp

root = Path(__file__).resolve().parents[1]
# Re-encode from first-generation exports, not the compressed web MP4s.
output = root / 'assets' / 'frames-v2'
output.mkdir(parents=True, exist_ok=True)
manifest = {}
for web_clip in sorted((root / 'assets' / 'video').glob('*.mp4')):
    source = root / 'video-masters' / web_clip.name
    if not source.is_file():
        raise FileNotFoundError(f'Original clip required: {source}')
    info = json.loads(sp.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,nb_frames', '-of', 'json', str(source)]))['streams'][0]
    width = min(info['width'], 1280 if source.stem == 'hero-kidney' else 896)
    height = round(width * info['height'] / info['width'] / 2) * 2
    count = int(info['nb_frames'])
    sp.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source), '-an', '-vf', f'scale={width}:{height}:flags=lanczos,tile=2x2:padding=0:margin=0', '-c:v', 'libwebp', '-quality', '74', '-compression_level', '4', '-start_number', '0', str(output / f'{source.stem}-%02d.webp')], check=True)
    files = sorted(output.glob(f'{source.stem}-*.webp'))
    assert len(files) == (count + 3) // 4, (source, count, files)
    print(source.stem, count, len(files), sum(f.stat().st_size for f in files))
    manifest[source.stem] = {'width': width, 'height': height, 'count': count}
(output / 'manifest.json').write_text(json.dumps(manifest, separators=(',', ':')) + '\n')
