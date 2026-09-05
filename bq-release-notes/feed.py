from __future__ import annotations

from datetime import datetime, timezone
import html
import re
from typing import Iterable
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET


FEED_URL = "https://docs.cloud.google.com/feeds/bigquery-release-notes.xml"
USER_AGENT = "bq-release-notes-lab/1.0"
MAX_ITEMS = 30


def fetch_release_notes(url: str = FEED_URL) -> dict:
    xml_text = _download(url)
    items = parse_release_notes(xml_text)

    return {
        "source": url,
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "count": len(items),
        "items": items,
    }


def parse_release_notes(xml_text: str, limit: int = MAX_ITEMS) -> list[dict]:
    root = ET.fromstring(xml_text)
    entries = list(_children_named(root, "entry")) or list(_children_named(root, "item"))
    parsed = [_parse_entry(entry) for entry in entries[:limit]]
    return [item for item in parsed if item["title"]]


def _download(url: str) -> str:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=15) as response:
        charset = response.headers.get_content_charset() or "utf-8"
        return response.read().decode(charset, errors="replace")


def _parse_entry(entry: ET.Element) -> dict:
    title = _text(entry, "title")
    published = _text(entry, "published") or _text(entry, "updated") or _text(entry, "pubDate")
    summary = _text(entry, "summary") or _text(entry, "content") or _text(entry, "description")
    link = _link(entry) or _text(entry, "link")

    return {
        "title": _clean(title),
        "published": _clean(published),
        "summary": _clean(summary),
        "link": _clean(link),
    }


def _children_named(root: ET.Element, name: str) -> Iterable[ET.Element]:
    for child in root.iter():
        if _local_name(child.tag) == name:
            yield child


def _text(root: ET.Element, name: str) -> str:
    for child in root:
        if _local_name(child.tag) == name:
            return "".join(child.itertext()).strip()
    return ""


def _link(root: ET.Element) -> str:
    for child in root:
        if _local_name(child.tag) == "link":
            href = child.attrib.get("href")
            if href:
                return href
    return ""


def _local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def _clean(value: str) -> str:
    without_tags = re.sub(r"<[^>]+>", " ", value or "")
    without_space_runs = re.sub(r"\s+", " ", without_tags)
    return html.unescape(without_space_runs).strip()
