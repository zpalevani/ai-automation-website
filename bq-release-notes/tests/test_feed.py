import unittest

from feed import parse_release_notes


SAMPLE_FEED = """<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <title>New BigQuery capability</title>
    <updated>2026-06-18T12:00:00Z</updated>
    <link href="https://cloud.google.com/bigquery/docs/release-notes#june_18_2026" />
    <summary>&lt;p&gt;BigQuery now supports a useful new capability.&lt;/p&gt;</summary>
  </entry>
  <entry>
    <title>Preview feature</title>
    <updated>2026-06-17T12:00:00Z</updated>
    <link href="https://cloud.google.com/bigquery/docs/release-notes#june_17_2026" />
    <summary>Preview support is available.</summary>
  </entry>
</feed>
"""


class FeedParserTest(unittest.TestCase):
    def test_parse_atom_release_notes(self):
        items = parse_release_notes(SAMPLE_FEED)

        self.assertEqual(len(items), 2)
        self.assertEqual(items[0]["title"], "New BigQuery capability")
        self.assertEqual(items[0]["published"], "2026-06-18T12:00:00Z")
        self.assertEqual(
            items[0]["link"],
            "https://cloud.google.com/bigquery/docs/release-notes#june_18_2026",
        )
        self.assertEqual(items[0]["summary"], "BigQuery now supports a useful new capability.")


if __name__ == "__main__":
    unittest.main()
