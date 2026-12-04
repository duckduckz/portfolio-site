from pathlib import Path
from PIL import Image


directory = Path("public/assets/illustrations")

targets = (
    "about-developer.webp",
    "contact-developer.webp",
)


for filename in targets:
    source = directory / filename

    target = directory / f"{source.stem}.optimized.webp"

    with Image.open(source) as image:
        image.save(
            target,
            format="WEBP",
            quality=84,
            method=6,
        )

    original_size = source.stat().st_size

    optimized_size = target.stat().st_size

    print(
        f"{filename}: "
        f"{original_size / 1024:.1f} KiB -> "
        f"{optimized_size / 1024:.1f} KiB"
    )

    if optimized_size >= original_size:
        target.unlink()

        print("original retained")