"""src 폴더의 대본, 코드, 그림, 글꼴을 index.html 하나로 묶는다.  실행: python3 build.py"""
import base64, json
from pathlib import Path
R = Path(__file__).resolve().parent; S = R / 'src'
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
read = lambda n: (S / n).read_text(encoding='utf-8')
font = lambda n: 'data:font/woff2;base64,' + b64(S / 'font' / f'{n}.woff2')
images = {p.stem: b64(p) for p in sorted((S / 'img').glob('*.webp'))}
script = read('script1.txt') + '\n' + read('script2.txt')
html = read('index.src.html')
for key, value in {
    '%%FONT_GD%%': font('GowunDodum-Regular'), '%%FONT_JU%%': font('Jua-Regular'),
    '%%IMG%%': json.dumps(images), '%%SCRIPT%%': json.dumps(script, ensure_ascii=False),
    '%%ENGINE%%': read('engine.js'),
}.items():
    html = html.replace(key, value)
(R / 'index.html').write_text(html, encoding='utf-8')
print('index.html', round((R / 'index.html').stat().st_size / 1e6, 1), 'MB')
