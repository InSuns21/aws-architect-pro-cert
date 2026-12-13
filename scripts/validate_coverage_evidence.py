"""Validate pointers to reviewed teaching material. Never infer teaching quality."""
import argparse
from datetime import date
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
LEDGER = 'plan/coverage-evidence.json'
ROLES = {'lesson': 'sections', 'service': 'sections', 'quiz': 'questions', 'flash': 'flashcards'}


def read(root, name):
    return json.loads((root / name).read_text(encoding='utf-8'))


def addressed(asset, role, anchor):
    field = {'lesson': 'title', 'service': 'key', 'quiz': 'id', 'flash': 'id'}[role]
    matches = [entry for entry in asset[ROLES[role]] if entry[field] == anchor]
    if len(matches) != 1:
        raise ValueError(f'expected one matching anchor, found {len(matches)}')
    result = {'entry': matches[0]}
    if role in ('lesson', 'service'):
        section = asset['sections'].index(matches[0]) + 1
        result['figures'] = [
            {key: fig[key] for key in ('src', 'alt', 'caption')}
            for fig in asset.get('diagrams', []) if fig.get('section') == section
        ]
    return result


def fingerprint(value):
    canonical = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return hashlib.sha256(canonical.encode('utf-8')).hexdigest()


def validate(root, strict=False):
    scope = read(root, 'plan/coverage.json')
    ledger = read(root, LEDGER)
    tasks = {t['asset']: t for t in read(root, 'plan/tasks.json') if t['asset']}
    official = {
        'skills': {s['id']: s for s in scope['skills']},
        'services': {s['name']: s for s in scope['officialServices']},
    }
    errors, release, counts = [], [], {}
    if set(ledger) != {'version', 'skills', 'services'} or ledger['version'] != 1:
        raise ValueError('unsupported coverage evidence schema')
    for group, expected in official.items():
        records = ledger[group]
        if not isinstance(records, dict):
            raise ValueError(f'{group} must be keyed by official identifier')
        counts[group] = {state: 0 for state in ('verified', 'partial', 'pending', 'stale')}
        errors.extend(f'{group}/{key}: unknown official identifier' for key in sorted(records.keys() - expected.keys()))
        for key, mapping in expected.items():
            prefix = f'{group}/{key}'
            if key not in records:
                counts[group]['pending'] += 1
                release.append(f'{prefix}: no reviewed evidence')
                continue
            row = records[key]
            try:
                status = row['status']
                if status not in ('verified', 'partial'):
                    raise ValueError('explicit records must be verified or partial; omit pending records')
                date.fromisoformat(row['checked'])
                if not re.fullmatch(r'[0-9a-f]{40}', row['commit']):
                    raise ValueError('review commit must be a full Git SHA')
                if not row['summary'].strip():
                    raise ValueError('missing manual review summary')
                gap = row.get('gap', '')
                if bool(gap.strip()) != (status == 'partial'):
                    raise ValueError('partial requires a gap; verified cannot have a gap')
                refs = row['references']
                if not refs:
                    raise ValueError('missing evidence references')
                seen, stale, roles, evidence_tasks = set(), False, set(), set()
                for ref in refs:
                    role, path, anchor = ref['role'], ref['path'], ref['anchor']
                    identity = role, path, anchor
                    if identity in seen or not anchor.strip() or not ref['explains'].strip():
                        raise ValueError(f'duplicate or empty reference: {identity}')
                    seen.add(identity)
                    task = tasks.get(path, {})
                    if role not in ROLES or task.get('kind') != role:
                        raise ValueError(f'path is not a registered {role} asset: {path}')
                    if group == 'services' and (role != 'service' or task['id'] != 'SERVICE-' + mapping['serviceId']):
                        raise ValueError(f'evidence must refer to the official service detail: {path}')
                    if group == 'skills' and role == 'service':
                        raise ValueError('skill evidence uses lesson, quiz and flash assets')
                    actual = read(root, path)
                    if actual['status'] != 'complete':
                        raise ValueError(f'incomplete evidence asset: {path}')
                    if role in ('quiz', 'flash') and addressed(actual, role, anchor)['entry']['task'] != key.rsplit('.', 1)[0]:
                        raise ValueError(f'evidence belongs to another task: {anchor}')
                    digest = ref['sha256']
                    if not re.fullmatch(r'[0-9a-f]{64}', digest):
                        raise ValueError(f'invalid evidence fingerprint: {anchor}')
                    roles.add(role)
                    evidence_tasks.add(task['id'])
                    if fingerprint(addressed(actual, role, anchor)) != digest:
                        stale = True
                        release.append(f'{prefix}: changed since review: {path} / {anchor}')
                    if strict:
                        old = subprocess.run(
                            ['git', 'show', f"{row['commit']}:{path}"],
                            cwd=root, capture_output=True, text=True, encoding='utf-8',
                        )
                        if old.returncode:
                            release.append(f"{prefix}: review commit/path unavailable: {row['commit']} / {path}")
                        elif fingerprint(addressed(json.loads(old.stdout), role, anchor)) != digest:
                            release.append(f"{prefix}: fingerprint disagrees with review commit: {anchor}")
                if status == 'verified':
                    required = {'lesson', 'quiz', 'flash'} if group == 'skills' else {'service'}
                    if not required <= roles or (group == 'skills' and mapping['lesson'] not in evidence_tasks):
                        raise ValueError('verified evidence lacks required text, practice, or assigned lesson')
                counts[group]['stale' if stale else status] += 1
                if status == 'partial':
                    release.append(f'{prefix}: partial: {gap}')
            except (KeyError, TypeError, AttributeError, ValueError, OSError) as exc:
                errors.append(f'{prefix}: {exc}')
    return counts, errors, release


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--strict', action='store_true', help='require complete, current verified evidence; clone history is needed')
    args = parser.parse_args()
    try:
        counts, errors, release = validate(ROOT, strict=args.strict)
    except (ValueError, KeyError, TypeError, AttributeError, OSError) as exc:
        parser.exit(1, f'Invalid evidence ledger: {exc}\n')
    for group, status in counts.items():
        print(f'{group}: ' + ', '.join(f'{key}={value}' for key, value in status.items()))
    for item in errors + (release if args.strict else [x for x in release if ': changed since review:' in x]):
        print(item, file=sys.stderr)
    if errors or (args.strict and release):
        raise SystemExit(1)


if __name__ == '__main__':
    main()
