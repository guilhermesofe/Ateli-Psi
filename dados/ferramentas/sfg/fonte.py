"""Limpa o texto do PDF de Sontag, Sobre la fotografía."""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
src = ROOT / "fontes" / "sontag-fotografia.txt"
raw = src.read_text(encoding="utf-8")
if "⟦s " in raw:
    print("Já limpo, nada a fazer.")
    import sys; sys.exit(0)

pages = raw.split("\x0c")
out = []

chapters = {
    12: "En la caverna de Platón",
    44: "Estados Unidos visto por fotografías, oscuramente",
    76: "Objetos melancólicos",
    122: "El heroísmo de la visión",
    162: "Evangelios fotográficos",
    212: "El mundo de la imagen",
    252: "Breve antología de citas",
}

for i, page in enumerate(pages):
    if i < 12:  # skip front matter
        continue
    if i >= 286:  # skip colophon
        break

    text = page.strip()
    if not text:
        continue

    # Remove page numbers (standalone lines like "16", "17")
    lines = text.split("\n")
    cleaned = []
    for line in lines:
        s = line.strip()
        if re.match(r"^\d{1,3}$", s):
            continue
        cleaned.append(line)
    text = "\n".join(cleaned)

    if i in chapters:
        out.append(f"\n⟦s {chapters[i]}⟧\n")

    out.append(f"⟦p {i}⟧")

    # Remove OCR artifacts
    text = re.sub(r"www\.esnips\.com/weblLinotipo\b", "", text)
    text = re.sub(r"www\.esnips\.com\S*", "", text)

    # Join broken lines (lines ending without period that continue)
    text = re.sub(r"-\n\s*", "", text)  # hyphenated words
    text = re.sub(r"(?<=[a-záéíóúñü,;])\n\s*(?=[a-záéíóúñü])", " ", text)

    out.append(text)

result = "\n".join(out)
dest = ROOT / "fontes" / "sontag-fotografia.txt"
dest.write_text(result, encoding="utf-8")
print(f"Escrito {len(result)} chars em {dest}")
