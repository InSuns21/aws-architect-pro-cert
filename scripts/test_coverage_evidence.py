import json
from pathlib import Path
import subprocess
import tempfile
import unittest

from validate_coverage_evidence import addressed, fingerprint, validate


class CoverageEvidenceTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.asset_path = 'docs/content/02.json'
        self.asset = {'status': 'complete', 'sections': [
            {'title': '原理', 'body': '本文'}, {'title': '別の節', 'body': '別の教材'},
        ]}
        self.put(self.asset_path, self.asset)
        self.put('plan/coverage.json', {'skills': [
            {'id': '1.1.1', 'lesson': 'DAY-02'}, {'id': '1.1.2', 'lesson': 'DAY-02'},
        ], 'officialServices': []})
        self.put('plan/tasks.json', [{'id': 'DAY-02', 'asset': self.asset_path, 'kind': 'lesson'}])
        self.git('init', '-q')
        self.git('add', '.')
        self.git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'review')
        self.row = {
            'status': 'partial', 'checked': '2026-12-13', 'commit': self.git('rev-parse', 'HEAD'),
            'summary': '本文確認済み', 'gap': '設問は未確認', 'references': [{
                'path': self.asset_path, 'role': 'lesson', 'anchor': '原理', 'explains': '確認事項',
                'sha256': fingerprint(addressed(self.asset, 'lesson', '原理')),
            }],
        }
        self.ledger = {'version': 1, 'skills': {'1.1.1': self.row}, 'services': {}}

    def git(self, *args):
        return subprocess.check_output(['git', *args], cwd=self.root, text=True).strip()

    def put(self, path, value):
        target = self.root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps(value, ensure_ascii=False), encoding='utf-8')

    def run_check(self, strict=False):
        self.put('plan/coverage-evidence.json', self.ledger)
        return validate(self.root, strict=strict)

    def test_pending_and_partial_do_not_block_development(self):
        counts, errors, release = self.run_check()
        self.assertEqual(errors, [])
        self.assertEqual(counts['skills'], {'verified': 0, 'partial': 1, 'pending': 1, 'stale': 0})
        self.assertTrue(any('no reviewed evidence' in r for r in release))
        self.assertTrue(any('partial:' in r for r in release))

    def test_unknown_identifier_and_empty_evidence_fail(self):
        self.ledger['skills']['1.1.999'] = self.row
        self.row['references'] = []
        _, errors, _ = self.run_check()
        self.assertTrue(any('unknown official' in r for r in errors))
        self.assertTrue(any('missing evidence' in r for r in errors))

    def test_broken_and_duplicate_anchors_fail(self):
        self.row['references'][0]['anchor'] = '存在しない'
        self.assertTrue(self.run_check()[1])
        self.asset['sections'].append(self.asset['sections'][0])
        self.put(self.asset_path, self.asset)
        self.row['references'][0]['anchor'] = '原理'
        self.assertTrue(self.run_check()[1])

    def test_modified_evidence_is_stale_even_after_title_is_preserved(self):
        self.asset['sections'][0]['body'] = '仕様を修正した新しい本文'
        self.put(self.asset_path, self.asset)
        counts, errors, release = self.run_check(strict=True)
        self.assertEqual(errors, [])
        self.assertEqual(counts['skills']['stale'], 1)
        self.assertTrue(any('changed since review' in r for r in release))

    def test_other_section_change_does_not_invalidate_this_review(self):
        self.asset['sections'][1]['body'] = 'この節はレビューの対象外'
        self.put(self.asset_path, self.asset)
        self.assertEqual(self.run_check(strict=True)[0]['skills']['stale'], 0)

    def test_verified_requires_practice_evidence(self):
        self.row['status'] = 'verified'
        del self.row['gap']
        self.assertTrue(any('lacks required' in r for r in self.run_check()[1]))

    def test_dangling_review_commit_fails_release(self):
        self.row['commit'] = 'a' * 40
        self.assertTrue(any('review commit/path unavailable' in r for r in self.run_check(strict=True)[2]))

    def test_recomputed_digest_is_not_a_manual_review(self):
        self.asset['sections'][0]['body'] = '仕様を修正した新しい本文'
        self.put(self.asset_path, self.asset)
        self.row['references'][0]['sha256'] = fingerprint(addressed(self.asset, 'lesson', '原理'))
        self.assertTrue(any('disagrees with review commit' in r for r in self.run_check(strict=True)[2]))


if __name__ == '__main__':
    unittest.main()
