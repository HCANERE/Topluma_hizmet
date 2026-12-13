"""Render local, editable Instagram carousels and narrated vertical videos.

Requires Pillow and ffmpeg/ffprobe on PATH. Run from the repository root.
"""

from __future__ import annotations

import json
import math
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "content" / "uretim" / "2026-12"
FONT_DIR = Path("C:/Windows/Fonts")
REGULAR = FONT_DIR / "segoeui.ttf"
BOLD = FONT_DIR / "segoeuib.ttf"

NAVY = "#14213D"
BLUE = "#004AC6"
TEAL = "#087F8C"
MUTED = "#43536B"
PAPER = "#F7FAFF"
PALE = "#E8F1FF"
WHITE = "#FFFFFF"
LINE = "#CFDDF2"

TOPICS = [
    {
        "slug": "gencler",
        "audience": "GENÇLER",
        "source": "CISA · Güvenli çevrimiçi alışkanlıklar",
        "audio": "gencler-ludo.wav",
        "slides": [
            ("Arkadaşın kod istedi. Ne yaparsın?", "Tanıdık hesaptan gelen isteği de doğrula.", "chat"),
            ("Hesap ele geçirilmiş olabilir", "Adı ve fotoğrafı aynı görünse bile mesajı kimin yazdığını bilemezsin.", "account"),
            ("Giriş kodu hesabın anahtarıdır", "Altı haneli doğrulama kodunu kimseyle paylaşma.", "code"),
            ("Dur. Ayrı kanaldan ara.", "Arkadaşını kayıtlı numarasından arayıp isteği doğrula.", "call"),
            ("Kodu paylaşma.", "Tıklamadan Önce Düşün · Gençler için kısa dersler", "shield"),
        ],
        "captions": [
            "Tanıdık bir hesaptan mesaj geldi: Sana gelen altı haneli kodu bana at.",
            "Bu mesajı gerçekten arkadaşın göndermiş olabilir mi? Hesabı ele geçirilmiş de olabilir.",
            "Tek kullanımlık doğrulama kodu, hesabına giriş yapmak için kullanılabilir.",
            "Bu yüzden kodu arkadaşına, destek görevlisine veya bir bağlantıdaki forma yazma.",
            "Mesajlaşmayı durdur. Arkadaşını önceden bildiğin numaradan ara ya da yüz yüze sor.",
            "Böylece isteği ayrı bir kanaldan doğrulamış olursun. Tıklamadan Önce Düşün.",
        ],
    },
    {
        "slug": "ebeveynler",
        "audience": "EBEVEYNLER",
        "source": "CISA · Oltalama uyarıları",
        "audio": "ebeveynler-ludo.wav",
        "slides": [
            ("Okuldan acil ödeme mesajı mı geldi?", "Mesajı okumak ayrı, ödeme yapmak ayrı bir karardır.", "chat"),
            ("Tanıdık ad kanıt değildir", "Okul adı ve düzgün yazı, gönderenin okul olduğunu göstermez.", "account"),
            ("Yeni hesaba dikkat", "Hesap numarası değiştiyse ve süre kısaysa işlemi durdur.", "payment"),
            ("Okulu sen ara", "Mesajdaki numara yerine bildiğin resmî kanalı kullan.", "call"),
            ("Doğrula, sonra ödeme yap", "Tıklamadan Önce Düşün · Ebeveynler için kısa dersler", "shield"),
        ],
        "captions": [
            "Telefonunuza bir mesaj geldi: Servis kaydı askıya alındı, bugün yeni hesaba ödeme yapın.",
            "Çocuğunuzun okuluyla ilgili olduğu için gerçek gibi görünebilir.",
            "Ancak mesajın düzgün yazılması veya okul adını içermesi, gönderenin okul olduğunu kanıtlamaz.",
            "Özellikle hesap numarası değiştiyse işlemi durdurun.",
            "Mesajdaki numarayı aramak yerine okulun daha önce kullandığınız resmî iletişim kanalından bilgi alın.",
            "Ödemeyi ancak doğruladıktan sonra yapın. Tıklamadan Önce Düşün.",
        ],
    },
    {
        "slug": "ileri-yas",
        "audience": "İLERİ YAŞ",
        "source": "FTC · Aile aciliyeti dolandırıcılığı",
        "audio": "ileri-yas-ludo.wav",
        "slides": [
            ("Tanıdık ses acil para istiyor", "Önce dur. Ses tanıdık gelse de isteği doğrula.", "sound"),
            ("Ses taklit edilebilir", "Yapay zekâ, bir yakınını andıran ses ve görüntü oluşturabilir.", "wave"),
            ("Yeni numara ve acele isteği", "Bu iki işaret birlikteyse para göndermeden önce kontrol et.", "payment"),
            ("Kayıtlı numaradan geri ara", "Ulaşamazsan başka bir aile üyesine sor.", "call"),
            ("Doğrulamadan para gönderme", "Tıklamadan Önce Düşün · İleri yaş için kısa dersler", "shield"),
        ],
        "captions": [
            "Bir yakınınızın sesine benzeyen arama geldi: Telefonum değişti, acilen para gönder.",
            "Günümüzde ses ve görüntü yapay zekâyla taklit edilebilir.",
            "Bu nedenle yalnızca sese güvenerek karar vermeyin.",
            "Önce konuşmayı durdurun. Arayanın verdiği numara yerine yakınınızın telefonunuzda kayıtlı numarasını siz arayın.",
            "Ulaşamazsanız başka bir aile üyesine danışın.",
            "Olay doğrulanmadan para veya kişisel bilgi göndermeyin. Tıklamadan Önce Düşün.",
        ],
    },
]


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(BOLD if bold else REGULAR), size)


def wrapped_lines(draw: ImageDraw.ImageDraw, value: str, face: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines: list[str] = []
    current = ""
    for word in value.split():
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=face) > width and current:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines


def draw_text_fit(draw: ImageDraw.ImageDraw, value: str, xy: tuple[int, int], width: int,
                  max_height: int, initial: int, minimum: int, color: str, bold: bool = False) -> int:
    for size in range(initial, minimum - 1, -2):
        face = font(size, bold)
        lines = wrapped_lines(draw, value, face, width)
        spacing = int(size * 1.28)
        if len(lines) * spacing <= max_height:
            for index, line in enumerate(lines):
                draw.text((xy[0], xy[1] + index * spacing), line, fill=color, font=face)
            return len(lines) * spacing
    raise ValueError(f"Text does not fit: {value}")


def round_rect(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], radius: int,
               fill: str, outline: str | None = None, width: int = 1) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_icon(draw: ImageDraw.ImageDraw, kind: str, center: tuple[int, int], scale: float) -> None:
    cx, cy = center
    s = scale
    def box(x1: float, y1: float, x2: float, y2: float) -> tuple[int, int, int, int]:
        return (int(cx + x1 * s), int(cy + y1 * s), int(cx + x2 * s), int(cy + y2 * s))

    draw.ellipse(box(-240, -240, 240, 240), fill="#E2F0F5")
    draw.ellipse(box(-205, -205, 205, 205), outline="#BFD8E8", width=max(2, int(3*s)))
    if kind in {"chat", "account", "code", "call"}:
        round_rect(draw, box(-130, -185, 130, 185), int(28*s), NAVY)
        round_rect(draw, box(-112, -160, 112, 143), int(18*s), WHITE)
        draw.rounded_rectangle(box(-30, 153, 30, 164), radius=int(5*s), fill="#BED1EA")
        if kind == "chat":
            round_rect(draw, box(-90, -120, 72, -50), int(17*s), PALE)
            round_rect(draw, box(-53, -25, 95, 55), int(17*s), "#C8F2EE")
            draw.text((cx-int(58*s), cy-int(108*s)), "•••", font=font(int(36*s), True), fill=BLUE)
            draw.text((cx-int(18*s), cy-int(15*s)), "?", font=font(int(56*s), True), fill=TEAL)
        elif kind == "account":
            draw.ellipse(box(-35, -96, 35, -26), fill=BLUE)
            round_rect(draw, box(-65, -9, 65, 58), int(30*s), BLUE)
            draw.line([(cx-int(69*s),cy+int(82*s)),(cx+int(69*s),cy+int(82*s))],fill="#9DAFCB",width=int(6*s))
            draw.line([(cx-int(47*s),cy+int(104*s)),(cx+int(47*s),cy+int(104*s))],fill="#C5D2E5",width=int(6*s))
        elif kind == "code":
            round_rect(draw, box(-85, -62, 85, 45), int(15*s), PALE)
            draw.text((cx-int(68*s),cy-int(48*s)), "••••••",font=font(int(47*s), True),fill=BLUE)
            draw.line([(cx-int(55*s),cy+int(73*s)),(cx+int(55*s),cy+int(73*s))],fill=TEAL,width=int(8*s))
        else:
            draw.arc(box(-62, -84, 62, 48), 145, 395, fill=BLUE, width=max(10,int(17*s)))
            draw.ellipse(box(-66, 54, -27, 93), fill=TEAL)
            draw.ellipse(box(28, 54, 67, 93), fill=TEAL)
    elif kind in {"sound", "wave"}:
        round_rect(draw, box(-148, -112, 148, 112), int(28*s), WHITE, LINE, max(2,int(3*s)))
        heights = [42, 73, 111, 164, 95, 127, 61, 151, 90, 54]
        for index, height in enumerate(heights):
            x = -112 + index * 25
            draw.line([(cx+int(x*s),cy-int(height*s/2)),(cx+int(x*s),cy+int(height*s/2))],fill=BLUE if index < 5 else TEAL,width=max(7,int(11*s)))
    elif kind == "payment":
        round_rect(draw, box(-158, -110, 158, 110), int(24*s), WHITE, LINE, max(2,int(3*s)))
        round_rect(draw, box(-158, -76, 158, -30), int(5*s), NAVY)
        draw.line([(cx-int(112*s),cy+int(10*s)),(cx+int(34*s),cy+int(10*s))],fill="#A5B6CE",width=max(5,int(7*s)))
        draw.line([(cx-int(112*s),cy+int(43*s)),(cx-int(17*s),cy+int(43*s))],fill="#C3D0E2",width=max(5,int(7*s)))
        draw.text((cx+int(65*s),cy-int(4*s)),"!",font=font(int(73*s), True),fill=TEAL)
    elif kind == "shield":
        points = [(cx,cy-int(172*s)),(cx+int(145*s),cy-int(111*s)),(cx+int(126*s),cy+int(52*s)),(cx,cy+int(170*s)),(cx-int(126*s),cy+int(52*s)),(cx-int(145*s),cy-int(111*s))]
        draw.polygon(points, fill=BLUE)
        draw.line([(cx-int(67*s),cy-int(3*s)),(cx-int(20*s),cy+int(45*s)),(cx+int(76*s),cy-int(62*s))],fill=WHITE,width=max(13,int(23*s)),joint="curve")


def render_slide(topic: dict, slide_index: int, portrait: bool) -> Path:
    width, height = (1080, 1920) if portrait else (1080, 1350)
    image = Image.new("RGB", (width, height), PAPER)
    draw = ImageDraw.Draw(image)
    margin = 82 if portrait else 72
    headline, body, icon = topic["slides"][slide_index]
    progress = (slide_index + 1) / 5

    draw.rectangle((0, 0, width, 16), fill=LINE)
    draw.rectangle((0, 0, int(width * progress), 16), fill=TEAL)
    label_width = max(180, math.ceil(draw.textlength(topic["audience"], font=font(26, True))) + 40)
    round_rect(draw, (margin, 74 if portrait else 58, margin+label_width, 120 if portrait else 104), 23, PALE)
    draw.text((margin+20, 79 if portrait else 63), topic["audience"], font=font(26, True), fill=BLUE)
    draw.text((width-margin-55, 75 if portrait else 59), f"{slide_index+1:02d}/05", font=font(27, True), fill=MUTED)

    title_y = 225 if portrait else 175
    title_height = 335 if portrait else 265
    draw_text_fit(draw, headline, (margin, title_y), width-2*margin, title_height,
                  82 if portrait else 72, 56 if portrait else 50, NAVY, True)

    icon_center = (width//2, 950 if portrait else 700)
    draw_icon(draw, icon, icon_center, 1.22 if portrait else 1.0)

    body_y = 1340 if portrait else 1010
    body_height = 230 if portrait else 170
    draw_text_fit(draw, body, (margin, body_y), width-2*margin, body_height,
                  51 if portrait else 43, 37 if portrait else 34, NAVY, False)

    footer_y = 1580 if portrait else height-125
    draw.line((margin, footer_y, width-margin, footer_y), fill=LINE, width=3)
    round_rect(draw, (margin, footer_y+31, margin+52, footer_y+83), 13, BLUE)
    draw.text((margin+15, footer_y+34), "T", font=font(35, True), fill=WHITE)
    draw.text((margin+70, footer_y+36), "Tıklamadan Önce Düşün", font=font(29, True), fill=NAVY)
    if slide_index == 4:
        draw.text((margin, footer_y-40), topic["source"], font=font(21), fill=MUTED)
    else:
        draw.text((width-margin-126, footer_y+41), "KURGU", font=font(22, True), fill=TEAL)

    folder = OUTPUT / "gorseller" / topic["slug"] / ("video" if portrait else "carousel")
    folder.mkdir(parents=True, exist_ok=True)
    path = folder / f"{slide_index+1:02d}.png"
    image.save(path, optimize=True)
    return path


def run_ffmpeg(args: list[str]) -> None:
    result = subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if result.returncode:
        raise RuntimeError(result.stderr[-2500:])


def audio_duration(path: Path) -> float:
    result = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                             "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
                            check=True, capture_output=True, text=True)
    return float(result.stdout.strip())


def timestamp(seconds: float) -> str:
    millis = round(seconds * 1000)
    hours, millis = divmod(millis, 3_600_000)
    minutes, millis = divmod(millis, 60_000)
    secs, millis = divmod(millis, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}.{millis:03d}"


def write_captions(topic: dict, duration: float) -> Path:
    captions = topic["captions"]
    weights = [max(1, len(text.split())) for text in captions]
    total_weight = sum(weights)
    start = 0.45
    lines = ["WEBVTT", "", "NOTE Timings are estimated from narration length; review before publishing.", ""]
    for index, caption in enumerate(captions):
        end = 0.45 + duration * sum(weights[:index + 1]) / total_weight
        lines.extend([f"{timestamp(start)} --> {timestamp(end)}", caption, ""])
        start = end
    output = OUTPUT / "videolar" / f"{topic['slug']}-ludo-tr.vtt"
    output.write_text("\n".join(lines), encoding="utf-8")
    return output


def render_video(topic: dict) -> dict:
    audio = OUTPUT / "ses" / topic["audio"]
    duration = audio_duration(audio)
    total = duration + 2.2
    weights = [len(caption.split()) for caption in topic["captions"]]
    fractions = [weight / sum(weights) for weight in weights] if len(weights) == 5 else [0.17, 0.22, 0.21, 0.24, 0.16]
    times = [round(total * fraction, 3) for fraction in fractions]
    times[-1] = round(total - sum(times[:-1]), 3)
    folder = OUTPUT / "videolar" / "_segments" / topic["slug"]
    folder.mkdir(parents=True, exist_ok=True)
    clips = []
    for index, seconds in enumerate(times):
        source = OUTPUT / "gorseller" / topic["slug"] / "video" / f"{index+1:02d}.png"
        clip = folder / f"{index+1:02d}.mp4"
        frames = round(seconds * 24)
        fade_start = max(0, seconds - 0.28)
        filter_graph = (f"zoompan=z='min(zoom+0.00045,1.035)':d={frames}:s=1080x1920:fps=24,"
                        f"fade=t=in:st=0:d=0.25,fade=t=out:st={fade_start:.3f}:d=0.28,format=yuv420p")
        run_ffmpeg(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-i", str(source),
                    "-vf", filter_graph, "-frames:v", str(frames), "-an", "-c:v", "libx264",
                    "-preset", "veryfast", "-crf", "22", str(clip)])
        clips.append(clip)
    list_file = folder / "list.txt"
    list_file.write_text("".join(f"file '{clip.as_posix()}'\n" for clip in clips), encoding="utf-8")
    silent = folder / "silent.mp4"
    run_ffmpeg(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0",
                "-i", str(list_file), "-c", "copy", str(silent)])
    output = OUTPUT / "videolar" / f"{topic['slug']}-ludo-9x16.mp4"
    run_ffmpeg(["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-i", str(audio),
                "-filter_complex", "[1:a]adelay=450:all=1,apad[a]", "-map", "0:v:0", "-map", "[a]",
                "-t", f"{total:.3f}", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                "-movflags", "+faststart", str(output)])
    captions = write_captions(topic, duration)
    if folder.resolve().is_relative_to(OUTPUT.resolve()):
        shutil.rmtree(folder)
    return {"file": str(output.relative_to(ROOT)), "audio_seconds": round(duration, 2),
            "video_seconds": round(total, 2), "scene_seconds": times,
            "captions": str(captions.relative_to(OUTPUT))}


def main() -> None:
    if not REGULAR.exists() or not BOLD.exists():
        raise FileNotFoundError("Segoe UI font files are required on this Windows computer")
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise RuntimeError("ffmpeg and ffprobe are required on PATH")
    manifest = {"canvas_carousel": "1080x1350", "canvas_video": "1080x1920", "fps": 24,
                "voice": "Google AI Studio Gemini 3.8 Flash TTS / Ludo", "topics": {}}
    for topic in TOPICS:
        carousel = [render_slide(topic, index, False) for index in range(5)]
        video_frames = [render_slide(topic, index, True) for index in range(5)]
        video = render_video(topic)
        manifest["topics"][topic["slug"]] = {
            "audience": topic["audience"], "source": topic["source"], "voice_file": f"ses/{topic['audio']}",
            "carousel": [str(path.relative_to(OUTPUT)) for path in carousel],
            "video_frames": [str(path.relative_to(OUTPUT)) for path in video_frames], **video,
        }
    (OUTPUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(manifest, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
