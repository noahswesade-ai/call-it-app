#!/usr/bin/env python3
"""Builds src/content/translations/<lang>.json from content/translations/<lang>/*.txt.

Each line: id|translated question|translated answer (answer may be empty).
Lines starting with # are comments. Run after editing any translation file:
    python3 tools/build-translations.py
"""
import json, pathlib, sys

root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'content' / 'translations'
out = root / 'src' / 'content' / 'translations'
problems = 0
for lang_dir in sorted(p for p in src.iterdir() if p.is_dir()):
    table = {}
    for f in sorted(lang_dir.glob('*.txt')):
        for n, line in enumerate(f.read_text(encoding='utf-8').splitlines(), 1):
            if not line.strip() or line.startswith('#'):
                continue
            parts = line.split('|')
            if len(parts) != 3:
                print(f'{f.name}:{n}: expected id|question|answer, got {len(parts)} parts', file=sys.stderr)
                problems += 1
                continue
            qid, prompt, answer = (p.strip() for p in parts)
            if qid in table:
                print(f'{f.name}:{n}: duplicate id {qid}', file=sys.stderr)
                problems += 1
            table[qid] = [prompt, answer] if answer else [prompt]
    (out / f'{lang_dir.name}.json').write_text(json.dumps(table, ensure_ascii=False, indent=0, sort_keys=True), encoding='utf-8')
    print(f'{lang_dir.name}: {len(table)} questions')
sys.exit(1 if problems else 0)
