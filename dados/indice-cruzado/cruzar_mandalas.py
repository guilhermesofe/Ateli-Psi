"""Cruza as mandalas do acervo (obras com tipo_mandala) com os trechos de um Doc de livro (ex.: OC 12).
Uso: python3 -I cruzar_mandalas.py acervo.json doc-trechos.txt saida.csv [rotulo]
Liga pela categoria da mandala e pelos símbolos citados no título/descrição da obra (em inglês ou português),
procurando o símbolo correspondente no título e na citação de cada trecho."""
import json, re, sys, csv, unicodedata
from collections import Counter
acervo_p, doc_p, out = sys.argv[1:4]
def norm(s):
    s = unicodedata.normalize("NFD", (s or "").lower()); return "".join(c for c in s if not unicodedata.combining(c))
# símbolo: (regex na obra, regex no trecho)
SIMB = {
 "mandala":   (r"mandala|yantra|khilkor", r"mandala|yantra"),
 "círculo":   (r"circle|circular|round|ring|disk|disc|roundel|tondo|circulo", r"circulo|circular|redond|esfera|globo"),
 "quadrado":  (r"square|quadrangle|four gates|quadrado", r"quadrad|quadratura"),
 "quatro":    (r"\bfour\b|quatern|quadripart|four directions|cardinal", r"\bquatro\b|quaternidade|quadripart|tetrade"),
 "centro":    (r"cent(er|re)|central|middle|centro", r"\bcentro\b|ponto central"),
 "lótus":     (r"lotus|padma|lotus", r"lotus|padma"),
 "rosa":      (r"\brose|rosette|rosace|rose window|rosacea", r"\brosa\b|rosacea"),
 "flor":      (r"flower|blossom|petal|flor", r"\bflor\b|flor de ouro"),
 "sol":       (r"\bsun\b|solar|surya|sol\b", r"\bsol\b|solar|solificatio"),
 "estrela":   (r"\bstar|constellation|zodiac|planet|astro", r"estrela|astros|planet"),
 "céu":       (r"heaven|celestial|cosmos|cosmic|sky|firmament", r"\bceu\b|celeste|cosm"),
 "serpente":  (r"serpent|snake|naga|dragon|ouroboros|uroboros", r"serpente|dragao|uroboro"),
 "cruz":      (r"\bcross\b|crucif|cruz", r"\bcruz\b|crucif"),
 "buda":      (r"buddha|bodhisattva|amitabha|avalokiteshvara|vairocana|tathagata", r"buda|bodhisattva|amitaba|avalokiteshvara"),
 "shiva":     (r"shiva|siva|shakti", r"shiva|shakti"),
 "cristo":    (r"christ|jesus|lamb of god|agnus dei|pantocrator|majestas", r"cristo|pantocrator|cordeiro"),
 "evangelistas": (r"evangelist|tetramorph|four living", r"evangelista|tetramorf"),
 "roda":      (r"wheel|bhavachakra|cakra|chakra|roda", r"\broda\b|relogio"),
 "labirinto": (r"labyrinth|maze|labirinto", r"labirint|circum-?ambula|espiral"),
 "árvore":    (r"\btree\b|arvore", r"arvore"),
 "fonte":     (r"fountain|spring|well of|fonte", r"\bfonte\b"),
 "olho":      (r"\beye", r"\bolho"),
 "cidade":    (r"city|palace|jerusalem|stupa|temple|mansion", r"cidade|jerusalem|templo|estupa|temenos"),
 "alquimia":  (r"alchem|philosopher|lapis|mercur|hermetic|rosicruc", r"alquim|lapis|pedra filosofal|mercurio|opus"),
 "dorje":     (r"vajra|dorje|thunderbolt", r"dorje"),
}
# tipo da mandala → símbolos que ele já implica
TIPO = {"Mandala": ["mandala"], "Mandala japonesa": ["mandala"], "Forma circular": ["círculo"], "Céu e cosmos": ["céu", "estrela"],
        "Alquimia": ["alquimia"], "Labirinto": ["labirinto"], "Rosácea": ["rosa"], "Árvore da vida": ["árvore"],
        "Roda da vida": ["roda"], "Yantra": ["mandala"], "Ordem do mundo": ["céu"]}
# trechos
txt = open(doc_p, encoding="utf-8-sig").read().replace("\r", "")
tre = {}
for m in re.finditer(r"\n\s*Trecho (\d+) — ([^\n]*)\n(.*?)(?=\n\s*Trecho \d+ — |\Z)", txt, re.S):
    n = int(m.group(1)); cit = re.search(r"Cita[çc][ãa]o[^:]*:\s*(.*)", m.group(3))
    tre[n] = {"titulo": m.group(2).strip(), "busca": norm(m.group(2) + " " + (cit.group(1) if cit else ""))}
simb_tre = {s: [n for n, t in tre.items() if re.search(rx_t, t["busca"])] for s, (_, rx_t) in SIMB.items()}
d = json.load(open(acervo_p, encoding="utf-8"))
rows, cont = [], Counter()
for artista, a in d["artistas"].items():
    for o in a["obras"]:
        if "tipo_mandala" not in o: continue
        texto = norm(" ".join(str(o.get(k, "")) for k in ("t", "en", "desc", "d", "r")))
        simbs = list(dict.fromkeys(TIPO.get(o["tipo_mandala"], []) + [s for s, (rx_o, _) in SIMB.items() if re.search(rx_o, texto)]))
        score = Counter()
        for s in simbs:
            for n in simb_tre[s]: score[n] += 1 / len(simb_tre[s])  # símbolo raro pesa mais
        top = [n for n, _ in sorted(score.items(), key=lambda x: (-x[1], x[0]))[:4]]
        for n in top: cont[n] += 1
        rows.append([o.get("q", ""), o.get("t", ""), o.get("a", ""), o.get("m", ""), o["tipo_mandala"], ", ".join(simbs),
                     "; ".join(f"{n} — {tre[n]['titulo']}" for n in top), o.get("fonte", "")])
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["Q", "Mandala", "Ano", "Museu", "Tipo", "Símbolos encontrados", "Trechos ligados (até 4, pelos símbolos em comum)", "Fonte"])
    w.writerows(rows)
lig = sum(1 for r in rows if r[6])
print(json.dumps({"mandalas": len(rows), "com_trecho": lig, "trechos_usados": len(cont),
                  "mais_ligados": [(n, tre[n]["titulo"], c) for n, c in cont.most_common(8)]}, ensure_ascii=False))
