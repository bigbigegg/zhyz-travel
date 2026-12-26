import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from server.extensions import diagnostics


class PrivateReports(unittest.IsolatedAsyncioTestCase):
    async def test_opt_in_permissions_limits_and_pruning(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(diagnostics, "DIRECTORY", Path(tmp)), \
                patch.object(diagnostics, "MAX_REPORTS", 2):
            folder = Path(tmp)
            self.assertFalse(diagnostics.enabled("prod"))
            folder.chmod(0o755)
            self.assertFalse(diagnostics.enabled("test"))
            folder.chmod(0o700)
            self.assertTrue(diagnostics.enabled("test"))
            report = diagnostics.Report(room=123456)
            self.assertIsNone(await report.save("local", ValueError("校验失败")))
            report.stage("request")
            for _ in range(3):
                self.assertTrue(await report.save("provider", ValueError("校验失败")))
            self.assertEqual(len(list(folder.iterdir())), 2)
            for path in folder.iterdir():
                os.utime(path, (1, 1))
            unrelated = folder / "unrelated"
            unrelated.touch()
            await diagnostics.cleanup()
            self.assertEqual(list(folder.iterdir()), [unrelated])
            folder.chmod(0o755)
            self.assertIsNone(await report.save("provider", ValueError("校验失败")))
