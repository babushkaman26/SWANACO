import json
import re
from pathlib import Path

import fitz


ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "anchorlist.pdf"
OUT_JS = ROOT / "anchor-products.js"
IMG_DIR = ROOT / "anchor-products"

CODE_RE = re.compile(r"^[0-9]{5}[A-Z]{0,2}$")
HEADER_WORDS = {
    "Item",
    "Description",
    "HSN",
    "Unit",
    "Sale",
    "Price",
    "Rs",
    "per",
    "number",
    "Standard",
    "Packing",
    "Quantity",
    "(Number)",
    "Maximum",
    "Retail",
    "(Inclusive",
    "of",
    "all",
    "taxes)",
    "Rs.",
}


def clean_text(value):
    return re.sub(r"\s+", " ", value or "").strip()


def page_variant(page):
    words = page.get_text("words")
    top_words = [w[4] for w in sorted(words, key=lambda item: (item[1], item[0])) if w[1] < 90]
    top = " ".join(top_words).upper()
    for variant in ("GRAPHITE BLACK", "SMART TOUCH SWITCH", "WEATHERPROOF BOX", "MINI MCB", "SILVER", "BLACK", "WHITE"):
        if variant in top:
            return variant.title()
    if "COVER PLATE" in top:
        return "Cover Plate"
    return ""


def block_text(words):
    lines = {}
    for w in sorted(words, key=lambda item: (item[5], item[6], item[7], item[0])):
        lines.setdefault(w[6], []).append(w[4])
    return clean_text(" ".join(" ".join(line) for _, line in sorted(lines.items())))


def extract_rows(doc):
    rows = []
    seen = set()

    for page_index, page in enumerate(doc):
        variant = page_variant(page)
        words = page.get_text("words")
        blocks = {}
        for word in words:
            blocks.setdefault(word[5], []).append(word)

        current_category = ""
        for _, block_words in sorted(blocks.items(), key=lambda item: min(w[1] for w in item[1])):
            right_words = [w for w in block_words if w[0] > 260]
            if not right_words:
                continue

            text = block_text(right_words)
            row_codes = [w for w in right_words if 270 <= w[0] <= 320 and CODE_RE.match(w[4])]

            if not row_codes:
                if text and not any(token in HEADER_WORDS for token in text.split()):
                    letters = [c for c in text if c.isalpha()]
                    upper_ratio = sum(1 for c in letters if c.isupper()) / len(letters) if letters else 0
                    if upper_ratio > 0.7 and len(text) > 3:
                        current_category = text
                continue

            item = row_codes[0][4]
            desc = block_text([w for w in right_words if 315 <= w[0] < 425])
            hsn = block_text([w for w in right_words if 425 <= w[0] < 462])
            price = block_text([w for w in right_words if 462 <= w[0] < 500])
            pack = block_text([w for w in right_words if 500 <= w[0] < 535])
            mrp = block_text([w for w in right_words if w[0] >= 535])

            if not desc or not price:
                continue

            key = (item, desc, variant)
            if key in seen:
                continue
            seen.add(key)

            rows.append(
                {
                    "code": item,
                    "name": desc,
                    "category": current_category or "Anchor Product",
                    "variant": variant,
                    "hsn": hsn,
                    "price": price,
                    "pack": pack,
                    "mrp": mrp,
                    "image": "",
                    "page": page_index + 1,
                }
            )

    return rows


def cover_designs(page):
    designs = []
    for word in page.get_text("words"):
      text = word[4]
      if text.isalpha() and len(text) >= 4 and (word[3] - word[1]) > 18:
          designs.append((word[1], text.title()))
    return sorted(designs)


def nearest_cover_design(designs, y):
    current = "Roma"
    for design_y, design in designs:
        if design_y <= y + 20:
            current = design
    return current


def extract_cover_plate_rows(doc, existing_keys):
    rows = []
    modules = [
        "1 Module",
        "2 Module",
        "3 Module",
        "4 Module",
        "6 Module",
        "8 Module Horizontal",
        "8 Module Square",
        "9 Module Horizontal",
        "12 Module",
        "16 Module",
        "18 Module",
    ]

    for page_index in range(11, min(14, doc.page_count)):
        page = doc[page_index]
        designs = cover_designs(page)
        lines = {}
        for word in page.get_text("words"):
            key = round(word[1] / 3) * 3
            lines.setdefault(key, []).append(word)

        sorted_lines = sorted(lines.items(), key=lambda item: item[0])
        for line_index, (line_y, words) in enumerate(sorted_lines):
            code_words = [w for w in sorted(words, key=lambda item: item[0]) if CODE_RE.match(w[4]) and w[4].startswith("668")]
            if len(code_words) < 4:
                continue

            color_words = [w[4] for w in words if w[0] < min(c[0] for c in code_words)]
            color_text = " ".join([w for w in color_words if w.lower() not in {"curve", "design", "code"}]).strip()
            if not color_text:
                color_text = page_variant(page) or "Cover Plate"

            price_words = []
            mrp_words = []
            pack_words = []
            for _, next_words in sorted_lines[line_index + 1 : line_index + 7]:
                nums = [w for w in sorted(next_words, key=lambda item: item[0]) if re.fullmatch(r"\d+", w[4]) and w[0] > 100]
                if len(nums) >= len(code_words):
                    if not price_words:
                        price_words = nums
                    elif not mrp_words:
                        mrp_words = nums
                    elif not pack_words:
                        pack_words = nums
                        break

            design = nearest_cover_design(designs, line_y)
            for idx, code_word in enumerate(code_words):
                module = modules[idx] if idx < len(modules) else f"Module {idx + 1}"
                code = code_word[4]
                name = f"{design} {color_text} Cover Plate with Base Frame, {module}"
                key = (code, name, "Cover Plate")
                if key in existing_keys:
                    continue
                existing_keys.add(key)

                rows.append(
                    {
                        "code": code,
                        "name": name,
                        "category": "COVER PLATE WITH BASE FRAME",
                        "variant": "Cover Plate",
                        "hsn": "85381090",
                        "price": price_words[idx][4] if idx < len(price_words) else "",
                        "pack": pack_words[idx][4] if idx < len(pack_words) else "",
                        "mrp": mrp_words[idx][4] if idx < len(mrp_words) else "",
                        "image": "",
                        "page": page_index + 1,
                    }
                )

    return rows


def extract_images(doc):
    IMG_DIR.mkdir(exist_ok=True)
    image_by_code = {}

    for page_index, page in enumerate(doc):
        if 11 <= page_index <= 13:
            continue

        words = page.get_text("words")
        labels = [w for w in words if w[0] < 260 and CODE_RE.match(w[4])]
        if not labels:
            continue

        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        page_w = page.rect.width

        for label in labels:
            code = label[4]
            if code in image_by_code:
                continue

            cx = (label[0] + label[2]) / 2
            y_top = max(label[1] - 66, 20)
            y_bottom = min(label[1] + 6, page.rect.height - 20)
            x_left = max(cx - 32, 10)
            x_right = min(cx + 32, min(250, page_w - 10))

            rect = fitz.Rect(x_left, y_top, x_right, y_bottom)
            crop = page.get_pixmap(matrix=fitz.Matrix(2.5, 2.5), clip=rect, alpha=False)
            if crop.width < 20 or crop.height < 20:
                continue

            filename = f"anchor-{code}.png"
            crop.save(IMG_DIR / filename)
            image_by_code[code] = f"anchor-products/{filename}"

    return image_by_code


def write_js(rows):
    data = json.dumps(rows, ensure_ascii=False, indent=2)
    OUT_JS.write_text(
        "window.anchorProducts = "
        + data
        + ";\n",
        encoding="utf-8",
    )


def main():
    doc = fitz.open(PDF)
    rows = extract_rows(doc)
    existing_keys = {(row["code"], row["name"], row["variant"]) for row in rows}
    rows.extend(extract_cover_plate_rows(doc, existing_keys))
    image_by_code = extract_images(doc)

    for row in rows:
        row["image"] = image_by_code.get(row["code"], "anchor.png.png")

    write_js(rows)
    print(f"Extracted {len(rows)} Anchor catalog products")
    print(f"Extracted {len(image_by_code)} Anchor product image crops")


if __name__ == "__main__":
    main()
