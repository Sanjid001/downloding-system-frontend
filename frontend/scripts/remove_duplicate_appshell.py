from pathlib import Path
import re

files = [
    'app/page.tsx',
    'app/downloads/page.tsx',
    'app/conversions/page.tsx',
    'app/ai-tools/page.tsx',
    'app/history/page.tsx',
    'app/settings/page.tsx',
    'app/optimization/page.tsx',
    'app/video-editor/page.tsx',
    'app/about/page.tsx',
    'app/system/page.tsx',
]

for p in files:
    path = Path(p)
    if not path.exists():
        print('missing', p)
        continue
    text = path.read_text(encoding='utf-8')
    original = text
    text = re.sub(r'^import \{ AppShell \} from "@/components/app-shell"\s*\n', '', text, flags=re.MULTILINE)
    text = re.sub(r'<AppShell>\s*\n', '', text)
    text = re.sub(r'\s*</AppShell>\s*\n', '', text)
    text = text.replace('</AppShell>', '')
    if text != original:
        path.write_text(text, encoding='utf-8')
        print('patched', p)
    else:
        print('no change', p)
