"""Build translated WebVTT tracks from the Turkish cue times and reviewed text."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "dist" / "media"
LABELS = {"en": "English", "zh-Hans": "简体中文", "hi": "हिन्दी", "es": "Español", "ar": "العربية"}
TIMING = re.compile(r"^([\d:.]+) --> ([\d:.]+)", re.MULTILINE)
TURKISH_TRACK = re.compile(
    r'<track kind="captions" src="media/([^"?]+)\.vtt(?:\?[^"]*)?" srclang="tr" label="Türkçe">', re.MULTILINE
)
GENERATED_TRACK = re.compile(r'<track kind="subtitles" src="media/[^"]+" srclang="[^"]+" label="[^"]+">')


def build_track(source_name, entry):
    times = TIMING.findall((MEDIA / f"{source_name}.vtt").read_text(encoding="utf-8-sig"))
    ends = entry.get("ends", list(range(1, len(times) + 1)))
    if not times or not ends or ends[-1] != len(times) or any(a >= b for a, b in zip([0] + ends, ends)):
        raise ValueError(f"{source_name}: invalid cue groups")
    if set(entry["text"]) != set(LABELS):
        raise ValueError(f"{source_name}: missing translation languages")

    tags = []
    for code, label in LABELS.items():
        lines = entry["text"][code]
        if len(lines) != len(ends) or any(not line.strip() or "\n\n" in line or "-->" in line for line in lines):
            raise ValueError(f"{source_name} ({code}): invalid translated cues")
        filename = f"{source_name.removesuffix('-tr')}-{code}.vtt"
        cues = ["WEBVTT"]
        for first, end, line in zip([0] + ends, ends, lines):
            cues.append(f"{times[first][0]} --> {times[end-1][1]}\n{line}")
        (MEDIA / filename).write_text("\n\n".join(cues) + "\n", encoding="utf-8", newline="\n")
        tags.append(f'<track kind="subtitles" src="media/{filename}" srclang="{code}" label="{label}">')
    return "".join(tags)


def main():
    translations = {}
    for file in sorted((ROOT / "content" / "altyazi").glob("*.json")):
        entries = json.loads(file.read_text(encoding="utf-8"))
        if translations.keys() & entries.keys():
            raise ValueError(f"{file.name}: duplicate video translations")
        translations.update(entries)

    html_path = ROOT / "dist" / "index.html"
    html = GENERATED_TRACK.sub("", html_path.read_text(encoding="utf-8"))
    names = set(TURKISH_TRACK.findall(html))
    if names != translations.keys():
        raise ValueError(f"Subtitle data does not match the video catalog: {names ^ translations.keys()}")
    html = TURKISH_TRACK.sub(lambda match: match[0] + build_track(match[1], translations[match[1]]), html)
    html_path.write_text(html, encoding="utf-8", newline="\n")
    print(f"Built {len(names) * len(LABELS)} subtitles for {len(names)} videos.")


if __name__ == "__main__":
    main()
