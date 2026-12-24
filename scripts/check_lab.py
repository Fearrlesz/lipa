"""Smoke-check the generated lab pages and benchmark values (stdlib only)."""

import argparse
import json
import math
import tomllib
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PREFIX = urlsplit(tomllib.loads((ROOT / "hugo.toml").read_text("utf-8"))["baseURL"]).path


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = set()
        self.meters = []
        self.headings = 0
        self.feed(path.read_text("utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            if attrs["id"] in self.ids:
                raise ValueError(f"Duplicate id: {attrs['id']}")
            self.ids.add(attrs["id"])
        if tag == "h1":
            self.headings += 1
        if tag in ("a", "img", "script", "link"):
            url = attrs.get("href") or attrs.get("src") or ""
            if url.startswith(PREFIX):
                self.links.add(url)
        if tag == "meter":
            self.meters.append((float(attrs["value"]), float(attrs["max"])))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("public", type=Path)
    public = parser.parse_args().public
    paths = ("", "lab/", "lab/pilot-v01/", "lab/lora-rank/", "benchmarks/")
    pages = {path: Document(public / path / "index.html") for path in paths}
    for path, doc in pages.items():
        assert doc.headings == 1, path
        assert PREFIX + "lab/" in doc.links, path
        for link in doc.links:
            target = public / unquote(urlsplit(link).path.removeprefix(PREFIX))
            if target.is_dir():
                target /= "index.html"
            assert target.exists(), (path, link)
    assert {PREFIX + path for path in paths[2:]} <= pages["lab/"].links

    assert "lora-initialization" in pages["lab/lora-rank/"].ids

    report = pages["lab/pilot-v01/"]
    data = json.loads((ROOT / "data/lab/pilot_v01.json").read_text("utf-8"))
    expected = []
    for group in data["groups"]:
        assert group["id"] in report.ids
        for row in group["rows"]:
            maximum = row["max"]
            for model in ("base", "adapter"):
                value = row[model]
                assert 0 <= value <= maximum
                expected.append((value, maximum))
    assert len(report.meters) == len(expected)
    for actual, intended in zip(report.meters, expected):
        assert all(math.isclose(a, b, rel_tol=1e-9) for a, b in zip(actual, intended))
    for figure in data["figures"]:
        assert PREFIX + figure["file"] in report.links
    print(f"Lab smoke checks passed: {len(pages)} pages, {len(expected)} benchmark bars")


if __name__ == "__main__":
    main()
