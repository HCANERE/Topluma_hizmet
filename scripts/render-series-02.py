"""Render the second Shorts series using downloaded Ludo WAV files."""

import importlib
import json
import shutil


renderer = importlib.import_module("render-educational-media")
renderer.OUTPUT = renderer.ROOT / "outputs" / "seri-02"
topics = json.loads((renderer.ROOT / "content" / "seri-02.json").read_text(encoding="utf-8"))
media = renderer.ROOT / "dist" / "media"

for topic in topics:
    slug = topic["slug"]
    topic["audio"] = slug + ".wav"
    frames = [renderer.render_slide(topic, index, True) for index in range(5)]
    video = renderer.render_video(topic)
    shutil.copyfile(renderer.ROOT / video["file"], media / f"{slug}-ludo-9x16.mp4")
    shutil.copyfile(renderer.OUTPUT / video["captions"], media / f"{slug}-ludo-tr.vtt")
    shutil.copyfile(frames[0], media / f"{slug}-ludo-poster.png")
    print(f"{slug}: {video['video_seconds']} s", flush=True)
