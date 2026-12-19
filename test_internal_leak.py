"""Static leak test: scans published HTML/JS for internal-infrastructure text
(local Windows paths, internal tool/workflow names, private IPs, token-shaped
strings) that shouldn't be on a public showcase site.

Precise patterns + a small allowlist. The allowlist does NOT waive a whole
pattern for a whole file -- it names the exact matched strings that are
legitimately public there (e.g. a bundled library's upstream attribution URL).
Any other hit of the same pattern in the same file still fails, so an entry
cannot quietly cover a future leak. New entries must be justified with a
comment.

Usage: python test_internal_leak.py
Exit 0 = PASS (no unallowlisted leaks), 1 = FAIL.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCAN_GLOBS = ["**/*.html"]
SKIP_DIRS = {".git", "node_modules", "_data"}

# (pattern, description) -- deliberately precise, not bare word matches.
PATTERNS = [
    (re.compile(r"[A-Za-z]:\\FINANCE\\", re.I), "local Finance data root path"),
    (re.compile(r"[A-Za-z]:\\worapp\\", re.I), "worapp workstation root path"),
    (re.compile(r"[A-Za-z]:/worapp/", re.I), "worapp workstation root path"),
    (re.compile(r"\bOPrava_\d", re.I), "internal OPrava_NN_NN handoff folder name"),
    (re.compile(r"\bMCP\b"), "internal MCP workflow reference"),
    (re.compile(r"\bGmail watcher\b", re.I), "internal Gmail watcher automation name"),
    (re.compile(r"\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b"),
     "internal/private IP address"),
    (re.compile(r"\b(?:api[_-]?key|secret|token|password)\s*[:=]\s*['\"][A-Za-z0-9_\-]{8,}['\"]", re.I),
     "possible embedded credential/token"),
    # The site must not link to the author's GitHub account or to the old
    # GitHub Pages copy of the smart-home site. Deliberately does NOT match
    # raw.githubusercontent.com -- that URL is the silent-update manifest the
    # version badges read, and it stays. The owner/repo part is captured as
    # well, so the allowlist can name one concrete URL instead of the whole file.
    (re.compile(r"(?<![A-Za-z0-9.-])github\.com/(?:[A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)?)?"
                r"|[A-Za-z0-9-]+\.github\.io(?:/[A-Za-z0-9._-]+)?", re.I),
     "public GitHub account/repo URL"),
]

# file -> pattern description -> exact matched strings that are known-OK there
# (compared case-insensitively, and they must equal what the pattern captures).
ALLOWLIST = {
    # Localised copies retain the same upstream library attribution.
    "en/finance/demo/Ucetni_kniha_v4.html": {
        "public GitHub account/repo URL": {"github.com/kurkle/color"},
    },
    "it/finance/demo/Ucetni_kniha_v4.html": {
        "public GitHub account/repo URL": {"github.com/kurkle/color"},
    },
    # Required attribution for the public map geometry, not the owner's account.
    "cestovani/italie/index.html": {
        "public GitHub account/repo URL": {"github.com/guglielmo/geojson-italy"},
    },
    "en/cestovani/italie/index.html": {
        "public GitHub account/repo URL": {"github.com/guglielmo/geojson-italy"},
    },
    "it/cestovani/italie/index.html": {
        "public GitHub account/repo URL": {"github.com/guglielmo/geojson-italy"},
    },
    # Bundled third-party chart library keeps its upstream attribution comment
    # (https://github.com/kurkle/color#readme) -- it points at the library's
    # author, not at this site's own account. If the bundle is ever rebuilt and
    # that URL changes, this test fails on purpose: re-check it, then update.
    "finance/demo/Ucetni_kniha_v4.html": {
        "public GitHub account/repo URL": {"github.com/kurkle/color"},
    },
    # The AI pages have a public explainer section "Skills, pluginy a MCP"
    # that describes what an MCP server is (CS/EN/IT). That is editorial
    # content about the technology, not a reference to the author's internal
    # tooling -- confirmed by the author 2026-10-16.
    "ai.html": {"internal MCP workflow reference": {"mcp"}},
    "en/ai.html": {"internal MCP workflow reference": {"mcp"}},
    "it/ai.html": {"internal MCP workflow reference": {"mcp"}},
    # Public article + video sources page about editing video with Claude in
    # DaVinci Resolve over MCP: MCP is the article's topic, and the GitHub URL
    # credits the third-party open-source DaVinci Resolve MCP server used in
    # the video -- not the author's own account or internal tooling.
    "ai-davinci-resolve.html": {
        "internal MCP workflow reference": {"mcp"},
        "public GitHub account/repo URL": {
            "github.com/samuelgursky/davinci-resolve-mcp",
            "github.com/samuelgursky/davinci-resolve-mcp.git",
        },
    },
    # The "My videos" hub lists the same public YouTube video by its title
    # ("... nastavení MCP krok za krokem").
    "videa/index.html": {"internal MCP workflow reference": {"mcp"}},
    "en/videa/index.html": {"internal MCP workflow reference": {"mcp"}},
    "it/videa/index.html": {"internal MCP workflow reference": {"mcp"}},
    "zdroje/claude-davinci-resolve-zdroje.html": {
        "internal MCP workflow reference": {"mcp"},
        "public GitHub account/repo URL": {"github.com/samuelgursky/davinci-resolve-mcp"},
    },
    # smart-home/blog.html used to be allowlisted for a workstation path from a
    # devlog entry. The text no longer contains it (re-checked 2026-09-12, zero
    # occurrences anywhere in the repo), so the entry was dropped rather than
    # left standing as a blanket waiver.
}


# The cookbook episodes (AVATAR_STUDIO/VIDEO/<RECIPE>/index.html) play their
# video from a release of this repository: together the files are ~278 MB and
# would push the published site to the 1 GB GitHub Pages limit. The address is
# only the player's source, not a link a visitor is sent to. Waived is exactly
# that -- the src of a <video> tag, an .mp4 from this one release, on these
# pages. A link to the repository, another release or another attribute on the
# same page still fails.
COOKBOOK_PAGE = re.compile(r"AVATAR_STUDIO/VIDEO/[^/]+/index\.html")
COOKBOOK_VIDEO_SRC = re.compile(
    r"(<video\b[^<>]*\ssrc=\")"
    r"(https://github\.com/bludek69-lgtm/osobni/releases/download/"
    r"kucharka-videa-2026-12-15/[a-z0-9-]+\.mp4)(?=\")"
)


def mask_cookbook_video(rel, text):
    """Blank out the waived video address, keeping offsets and line numbers."""
    if not COOKBOOK_PAGE.fullmatch(rel):
        return text
    return COOKBOOK_VIDEO_SRC.sub(lambda m: m.group(1) + " " * len(m.group(2)), text)


def iter_files():
    for pattern in SCAN_GLOBS:
        for p in ROOT.glob(pattern):
            if any(part in SKIP_DIRS for part in p.parts):
                continue
            yield p


def main():
    findings = []
    for path in iter_files():
        rel = path.relative_to(ROOT).as_posix()
        try:
            text = path.read_text(encoding="utf-8", errors="ignore")
        except Exception as e:
            findings.append((rel, "ERROR", f"could not read: {e}"))
            continue
        text = mask_cookbook_video(rel, text)
        allowed = ALLOWLIST.get(rel, {})
        for regex, desc in PATTERNS:
            ok = {v.lower() for v in allowed.get(desc, ())}
            # Report every distinct value, not just the first hit -- two
            # different leaks of the same class in one file are two findings.
            reported = set()
            for m in regex.finditer(text):
                value = m.group(0)
                key = value.lower()
                if key in ok or key in reported:
                    continue
                reported.add(key)
                line_no = text.count("\n", 0, m.start()) + 1
                findings.append((rel, f"L{line_no}", f"{desc}: {value!r}"))

    if findings:
        print(f"RESULT: FAIL ({len(findings)} leak(s))")
        for rel, loc, msg in findings:
            print(f"  [{loc}] {rel}: {msg}")
        return 1

    print("RESULT: PASS (no leaks found outside allowlist)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
