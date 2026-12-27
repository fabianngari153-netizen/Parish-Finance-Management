import os
import re
from pathlib import Path
from PIL import Image, ImageDraw

ICON_PATH = Path("public/icon-512.png")
RES_DIR = Path("android/app/src/main/res")
BG_COLOR = (7, 14, 30, 255)  # #070e1e
BG_HEX = "#070e1e"

DENSITIES = {
    "mipmap-mdpi": (48, 108),
    "mipmap-hdpi": (72, 162),
    "mipmap-xhdpi": (96, 216),
    "mipmap-xxhdpi": (144, 324),
    "mipmap-xxxhdpi": (192, 432),
}


def make_round(img: Image.Image) -> Image.Image:
    size = img.size[0]
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def make_foreground(src: Image.Image, fg_size: int) -> Image.Image:
    canvas = Image.new("RGBA", (fg_size, fg_size), BG_COLOR)
    inner_size = int(fg_size * 0.72)
    resized = src.resize((inner_size, inner_size), Image.Resampling.LANCZOS)
    offset = (fg_size - inner_size) // 2
    canvas.paste(resized, (offset, offset), resized)
    return canvas


def main() -> None:
    if not ICON_PATH.exists() or not RES_DIR.exists():
        print("Skipping Android icon generation (icon or Android res directory missing).")
        return

    src = Image.open(ICON_PATH).convert("RGBA")

    for folder, (launcher_size, fg_size) in DENSITIES.items():
        out_dir = RES_DIR / folder
        out_dir.mkdir(parents=True, exist_ok=True)

        launcher = src.resize((launcher_size, launcher_size), Image.Resampling.LANCZOS)
        launcher.save(out_dir / "ic_launcher.png", "PNG")
        make_round(launcher).save(out_dir / "ic_launcher_round.png", "PNG")
        make_foreground(src, fg_size).save(out_dir / "ic_launcher_foreground.png", "PNG")

    bg_xml = RES_DIR / "values" / "ic_launcher_background.xml"
    if bg_xml.exists():
        content = bg_xml.read_text(encoding="utf-8")
        updated = re.sub(
            r'(<color name="ic_launcher_background">)[^<]+(</color>)',
            rf"\g<1>{BG_HEX}\g<2>",
            content,
        )
        bg_xml.write_text(updated, encoding="utf-8")

    # Ensure adaptive icon uses matching solid background
    print(f"Generated Android launcher icons in {RES_DIR} using {ICON_PATH}.")


if __name__ == "__main__":
    main()
