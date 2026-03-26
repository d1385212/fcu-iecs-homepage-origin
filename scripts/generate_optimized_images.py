import re
from pathlib import Path
from urllib.parse import unquote
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]


def save_cover_webp(src_path: Path, target_w: int, target_h: int, quality: int = 72):
    with Image.open(src_path) as image:
        image = image.convert("RGB")
        fitted = ImageOps.fit(image, (target_w, target_h), method=Image.Resampling.LANCZOS)
        out_path = src_path.with_suffix(src_path.suffix + f".{target_w}w.webp")
        fitted.save(out_path, format="WEBP", quality=quality, method=6)
        return out_path


def main():
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    image_re = re.compile(r'<img[^>]*src="(?P<src>\./media/img/[^"]+)"[^>]*class="(?P<class>[^"]+)"', re.IGNORECASE)

    card_banners = []
    video_thumbs = []

    for match in image_re.finditer(index_html):
        src = match.group("src").replace("./", "")
        src = unquote(src)
        class_name = match.group("class")
        if "card-img-scale" in class_name:
            card_banners.append(src)
        elif "card-img-top" in class_name and "/video/" in src:
            video_thumbs.append(src)

    generated = []

    for rel in sorted(set(card_banners)):
        src = ROOT / rel
        if not src.exists():
            continue
        generated.append(save_cover_webp(src, 416, 146, quality=68))
        generated.append(save_cover_webp(src, 636, 224, quality=70))

    for rel in sorted(set(video_thumbs)):
        src = ROOT / rel
        if not src.exists():
            continue
        generated.append(save_cover_webp(src, 360, 203, quality=68))

    print(f"generated {len(generated)} files")
    for path in generated:
        print(path.relative_to(ROOT).as_posix())


if __name__ == "__main__":
    main()
