import sys
import unittest
from unittest.mock import patch
import requests
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from build import bitmap_suffix, fetch_artwork


class ArtworkTests(unittest.TestCase):
    def test_retry_restarts_truncated_preview_and_keeps_the_limit(self):
        image = {"url": "https://modelscope.cn/preview.png?view=false", "bytes": 123}
        dropped = requests.exceptions.ChunkedEncodingError("truncated")
        with patch("build.time.sleep"), patch("build.fetch", side_effect=[dropped, b"ok"]) as fetch:
            self.assertEqual(fetch_artwork(image), b"ok")
            retry_url, limit = fetch.call_args.args
            self.assertTrue(retry_url.startswith(image["url"] + "&kpm_build="))
            self.assertEqual(limit, image["bytes"])
        with patch("build.time.sleep"), patch("build.fetch", side_effect=dropped) as fetch:
            with self.assertRaises(requests.exceptions.ChunkedEncodingError):
                fetch_artwork(image)
            self.assertEqual(fetch.call_count, 4)
        with patch("build.fetch", side_effect=ValueError("over limit")) as fetch:
            with self.assertRaises(ValueError):
                fetch_artwork(image)
            fetch.assert_called_once()

    def test_static_vector(self):
        self.assertEqual(".svg", bitmap_suffix(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M0 0h24v24H0Z" fill="#176c71"/></svg>'))

    def test_active_external_and_recursive_vectors_rejected(self):
        for body in ('<script>alert(1)</script>', '<image href="https://example.invalid/test.png"/>', '<g onclick="run()"/>', '<defs><clipPath id="loop"><g clip-path="url(#loop)"/></clipPath></defs>'):
            with self.subTest(body=body), self.assertRaises(ValueError):
                bitmap_suffix(('<svg xmlns="http://www.w3.org/2000/svg">' + body + '</svg>').encode())
