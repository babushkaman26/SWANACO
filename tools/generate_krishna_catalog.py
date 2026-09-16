from html import escape
import json
import re
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "krishna_industrial_products.xlsx"
DATA_FILE = ROOT / "krishna-products.js"
PAGES_DIR = ROOT / "krishna-products"


def clean(value):
    return " ".join(str(value or "").split()).strip()


def summary(value):
    text = clean(value)
    if len(text) <= 280:
        return text
    return text[:277].rsplit(" ", 1)[0] + "..."


def slugify(value):
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return slug or "product"


def category_for(value):
    text = value.lower()
    if any(word in text for word in ("circuit", "contactor", "switchgear", "switch", "breaker", "mpcb", "starter", "fuse", "push-button", "capacitor", "relay")):
        return "switchgear"
    if any(word in text for word in ("cable", "cable-tie", "cable-gland", "cable-lug", "terminal", "bus-bar")):
        return "cables"
    if any(word in text for word in ("light", "tube")):
        return "lighting"
    if any(word in text for word in ("sensor", "timer", "meter", "multimeter", "drive", "power-supply", "hooter")):
        return "automation"
    return "accessories"


def specs_for(rows):
    specs = {}
    for product, url, label, value in rows:
        key = clean(url)
        if not key or not clean(label) or not clean(value):
            continue
        specs.setdefault(key, [])
        pair = (clean(label), clean(value))
        if pair not in specs[key]:
            specs[key].append(pair)
    return specs


def page_html(product, specs):
    title = escape(product["name"])
    description = escape(product["description"] or "Industrial electrical product supplied by SWANACO.")
    image = escape(product["image_url"], quote=True)
    price = escape(product["price"] or "Price on request")
    spec_rows = "".join(
        f"<tr><th>{escape(label)}</th><td>{escape(value)}</td></tr>" for label, value in specs
    ) or "<tr><th>Availability</th><td>Confirm current stock and specification with SWANACO.</td></tr>"
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="{description[:155]}"><title>{title} | SWANACO</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root{{--red:#C8102E;--red-dark:#9B0C23;--cream:#FFF5F5;--grey:#6B7280;--dark:#1A0A0A;--border:#F0D0D0;}}
    *{{box-sizing:border-box}}body{{margin:0;color:var(--dark);font-family:'DM Sans',sans-serif}}a{{color:var(--red);text-decoration:none}}
    .topbar{{background:var(--red-dark);color:#fff;padding:8px 24px;font-size:.78rem;text-align:center}}header{{border-bottom:2px solid var(--red);padding:16px 24px}}.nav{{max-width:1120px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:20px}}.logo{{font:900 1.5rem 'Playfair Display',serif;color:var(--red);letter-spacing:2px}}.navlinks{{display:flex;gap:18px;font-size:.88rem;font-weight:600}}.page{{max-width:1120px;margin:auto;padding:52px 24px 70px}}.crumb{{font-size:.8rem;color:var(--grey);margin-bottom:28px}}.crumb a{{color:var(--grey)}}.product{{display:grid;grid-template-columns:minmax(260px,420px) 1fr;gap:58px;align-items:start}}.visual{{border:1px solid var(--border);border-radius:14px;background:#fff5f5;padding:22px;position:sticky;top:24px}}.visual img{{width:100%;aspect-ratio:1;object-fit:contain;border-radius:8px;background:#fff}}.eyebrow{{color:var(--red);font-size:.74rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:12px}}h1{{font:900 clamp(2rem,4vw,3.25rem)/1.08 'Playfair Display',serif;margin:0 0 16px}}.description{{color:var(--grey);line-height:1.8;max-width:650px}}.price{{font-size:1.2rem;font-weight:700;color:var(--red);margin:26px 0}}.button{{display:inline-block;background:var(--red);color:#fff;font-weight:700;padding:13px 22px;border-radius:8px;margin:0 8px 8px 0}}.button.secondary{{background:var(--cream);color:var(--red)}}.spec-section{{margin-top:44px}}h2{{font:900 1.7rem 'Playfair Display',serif;margin-bottom:16px}}table{{width:100%;border-collapse:collapse;border:1px solid var(--border);font-size:.88rem}}th,td{{padding:12px 14px;text-align:left;border-bottom:1px solid var(--border);vertical-align:top}}th{{width:34%;color:var(--red);background:var(--cream)}}tr:last-child th,tr:last-child td{{border-bottom:0}}.source{{margin-top:24px;font-size:.78rem;color:var(--grey)}}footer{{background:var(--dark);color:#fff;padding:28px 24px;text-align:center;font-size:.8rem}}@media(max-width:700px){{.navlinks{{gap:8px;font-size:.76rem}}.product{{grid-template-columns:1fr;gap:30px}}.visual{{position:static}}}}
  </style>
</head>
<body><div class="topbar">Serving Delhi NCR &amp; Pan India | GST invoices on all orders</div>
<header><div class="nav"><a class="logo" href="../index.html">SWANACO</a><div class="navlinks"><a href="../products.html">All Products</a><a href="../brands.html">Brands</a><a href="../quote.html">Get Quote</a></div></div></header>
<main class="page"><div class="crumb"><a href="../products.html">Products</a> &rsaquo; {title}</div><div class="product"><div class="visual"><img src="{image}" alt="{title}" loading="eager"></div><div><div class="eyebrow">Krishna Industrial Catalogue</div><h1>{title}</h1><p class="description">{description}</p><div class="price">{price}</div><a class="button" href="../quote.html?product={escape(product['name'], quote=True)}">Request a Quote</a><a class="button secondary" href="https://wa.me/919821258991?text=Hi%20SWANACO%2C%20I%20need%20{escape(product['name'], quote=True)}" target="_blank">WhatsApp Us</a><section class="spec-section"><h2>Product specifications</h2><table>{spec_rows}</table></section><p class="source">Catalogue source: <a href="{escape(product['source_url'], quote=True)}" target="_blank" rel="noopener">Krishna Industrial</a>. Prices and availability should be confirmed before ordering.</p></div></div></main>
<footer>SWANACO - Swami Nath Trading Company | Delhi NCR | <a href="../contact.html">Contact us</a></footer></body></html>'''


def main():
    workbook = openpyxl.load_workbook(WORKBOOK, read_only=True, data_only=True)
    product_rows = list(workbook["Products"].iter_rows(min_row=2, values_only=True))
    specification_rows = list(workbook["Specifications"].iter_rows(min_row=2, values_only=True))
    specifications = specs_for(specification_rows)
    products = []
    used_slugs = set()
    PAGES_DIR.mkdir(exist_ok=True)

    for row in product_rows:
        name, category_url, source_url, price, _image, image_url, description = [clean(value) for value in row]
        base_slug = slugify(name)
        slug = base_slug
        suffix = 2
        while slug in used_slugs:
            slug = f"{base_slug}-{suffix}"
            suffix += 1
        used_slugs.add(slug)
        product = {
            "name": name,
            "category": category_for(category_url),
            "price": price,
            "description": summary(description),
            "image_url": image_url,
            "source_url": source_url,
            "page": f"krishna-products/{slug}.html",
        }
        products.append(product)
        PAGES_DIR.joinpath(f"{slug}.html").write_text(page_html(product, specifications.get(source_url, [])), encoding="utf-8")

    DATA_FILE.write_text("window.krishnaProducts = " + json.dumps(products, ensure_ascii=True, indent=2) + ";\n", encoding="utf-8")
    print(f"Generated {len(products)} product records and {len(products)} landing pages.")


if __name__ == "__main__":
    main()
