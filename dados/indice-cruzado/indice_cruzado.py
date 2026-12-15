"""Índice Cruzado — liga o que cada obra retrata (campo "r" do acervo, vindo do Wikidata)
aos verbetes e trechos do Dicionário de Símbolos e de O Homem e seus Símbolos.
Uso: python3 -I indice_cruzado.py acervo.json dic1.txt dic2.txt homem.txt saida.xlsx [oc91.txt] [oc12.txt] [livro-dos-simbolos.txt] [oc5.txt]
Rodar de novo sempre que houver mais trechos: os verbetes novos entram sozinhos."""
import json, re, sys, unicodedata, collections, datetime
from openpyxl import Workbook

acervo_p, dic1, dic2, homem_p, out = sys.argv[1:6]
oc91_p = sys.argv[6] if len(sys.argv) > 6 else None
oc12_p = sys.argv[7] if len(sys.argv) > 7 and sys.argv[7] != "-" else None
tas_p = sys.argv[8] if len(sys.argv) > 8 and sys.argv[8] != "-" else None
oc5_p = sys.argv[9] if len(sys.argv) > 9 else None

def _base(s):
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()

# Sinônimos de grafia (Ganeça = Ganesha etc.): cada variante vira a forma canônica antes de cruzar.
import os
_SIN = {}
_sp = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ferramentas", "sinonimos-grafia.json")
if os.path.exists(_sp):
    for g in json.load(open(_sp, encoding="utf-8"))["grupos"]:
        for v in g[1:]:
            _SIN[_base(v)] = _base(g[0])

def norm(s):
    s = _base(s)
    return " ".join(_SIN.get(w, w) for w in s.split()) if _SIN else s

def blocos(txt, rx):
    partes = re.split(rx, txt)
    # partes: [antes, num, resto, num, resto...]
    for i in range(1, len(partes) - 1, 2):
        yield int(partes[i]), partes[i + 1]

# ---------- Dicionário ----------
dic = {}
txt = open(dic1, encoding="utf-8-sig").read() + "\n" + open(dic2, encoding="utf-8-sig").read()
for n, corpo in blocos(txt, r"\n\s*Trecho (\d+) — "):
    titulo = corpo.split("\n", 1)[0].strip()
    m = re.search(r"verbetes? (.+?) \(pp?\.", corpo)
    cit = re.search(r'Citação completa:\s*"?(.*?)"?\s*(?:\n\s*\n|\Z)', corpo, re.S)
    if not m:
        continue
    dic[n] = {"titulo": titulo, "verbete_bruto": m.group(1).strip(), "cit": (cit.group(1).strip() if cit else ""), "texto": corpo}

def chaves_do_verbete(v):
    """'ASNO, JUMENTA' -> ASNO, JUMENTA ; 'AFRODITE (Vênus)' -> AFRODITE, VÊNUS ; 'AUM (ou OM)' -> AUM, OM"""
    nomes = []
    for p in re.findall(r"\(([^)]*)\)", v):
        p = re.sub(r"^ou\s+", "", p.strip())
        if p and (p.isupper() or re.fullmatch(r"[A-ZÀ-Ü][a-zà-ü]+", p)):
            nomes.append(p)
    base = re.sub(r"\([^)]*\)", "", v)
    for p in re.split(r",| e | ou ", base):
        p = p.strip()
        if p and p.upper() == p:
            nomes.append(p)
    return nomes

def singular(w):
    cands = [w]
    for suf, rep in (("oes", "ao"), ("aes", "ao"), ("ais", "al"), ("eis", "el"), ("is", "il"), ("res", "r"), ("zes", "z"), ("ses", "s"), ("s", "")):
        if w.endswith(suf) and len(w) > len(suf) + 2:
            cands.append(w[: -len(suf)] + rep)
    return cands

verbetes = collections.defaultdict(list)   # chave normalizada -> [nº trecho]
nome_verbete = {}
for n, d in sorted(dic.items()):
    principal = chaves_do_verbete(d["verbete_bruto"])
    rotulo = d["verbete_bruto"]
    for k in principal:
        nk = norm(k)
        for forma in {nk, *singular(nk)}:   # ANJOS também responde por "anjo"
            if n not in verbetes[forma]:
                verbetes[forma].append(n)
            nome_verbete.setdefault(forma, re.sub(r"\s*\([^)]*\)", "", rotulo).strip())

# Sinônimos seguros (rótulo do Wikidata -> verbete). Só valem se o verbete já existir.
ALIAS = {
    "jesus": "cristo", "jesus cristo": "cristo", "cristo": "cristo",
    "cachorro": "cao", "barco": "barca", "pomba": "pomba", "pombo": "pomba",
    "cobra": "serpente", "veado": "cervo", "caveira": "cranio", "venus": "afrodite",
    "lua": "lua", "sol": "sol", "estrela": "estrela", "satanas": "diabo", "lucifer": "diabo",
    "cupido": "eros", "monte": "montanha", "rio": "rio", "mar": "mar", "oceano": "oceano",
    "fogo": "fogo", "chama": "chama", "nu": "nudez", "nudez": "nudez",
}

# Tabela de nomes (12/12): rótulo do Wikidata -> verbete do Dicionário. Só vale se o verbete existir.
ALIAS.update({
    "adoracao dos magos": "mago",
    "agricultor": "agricultura",
    "bailarino": "danca",
    "ballet": "danca",
    "banheira": "banho",
    "barco a vela": "barca",
    "barril": "tonel",
    "batalha": "guerra",
    "batismo de jesus": "batismo",
    "bebe": "crianca",
    "biblia": "livro",
    "biga": "carro",
    "bobo da corte": "louco",
    "bruxa": "feiticeiro",
    "cabeca humana": "cabeca",
    "cabelo castanho": "cabelo",
    "cabelo grisalho": "cabelo",
    "cabelo loiro": "cabelo",
    "cabelo longo": "cabelo",
    "cabelo preto": "cabelo",
    "cabelo ruivo": "cabelo",
    "cama": "leito",
    "campo agricola": "campo",
    "capacete de combate": "capacete",
    "carroca": "carro",
    "carruagem": "carro",
    "casa de campo": "casa",
    "cemiterio": "tumulo",
    "cesto": "cesta",
    "cigarro": "fumaca",
    "circunferencia": "circulo",
    "combate": "guerra",
    "coroa de espinhos": "coroa",
    "corpo de agua": "agua",
    "cortina": "veu",
    "cranio humano": "cranio",
    "crucificacao": "cruz",
    "crucificacao de jesus": "cruz",
    "crucifixo": "cruz",
    "cruz crista": "cruz",
    "cupressus": "cipreste",
    "curso de agua": "rio",
    "danca folclorica": "danca",
    "de pe": "pe",
    "decubito": "leito",
    "dedo indicador": "dedo",
    "diana": "artemis",
    "diluvio de genesis": "diluvio",
    "dilvio de genesis": "diluvio",
    "dilúvio de genesis": "diluvio",
    "edificio": "casa",
    "elmo de hades": "capacete",
    "escada de mao": "escada",
    "escultura": "estatueta",
    "estatua": "estatueta",
    "fumar": "fumaca",
    "fumo": "fumaca",
    "gado bovino": "boi",
    "gondola": "barca",
    "halo": "aureola",
    "harpa": "harpa",
    "historia da criacao no genesis": "criacao",
    "idoso": "velhice",
    "instrumento musical": "musica",
    "inundacao": "diluvio",
    "jarro": "jarra",
    "juizo final": "juizo",
    "lagoa artificial": "lago",
    "lamentacao de cristo": "lamentacao",
    "lavar": "ablucao",
    "leda": "cisne",
    "leitura": "livro",
    "luz da lua": "lua",
    "madona e o menino": "virgem",
    "medusa": "gorgonas",
    "menina": "crianca",
    "menino": "crianca",
    "menino jesus": "crianca",
    "minerva": "atena",
    "moinho de vento": "moinho",
    "monte fuji": "montanha",
    "mulher nua": "nudez",
    "musico": "musica",
    "neptuno": "poseidon",
    "noite nao madrugada": "noite",
    "nu artistico": "nudez",
    "ondas oceanicas de superficie": "onda",
    "panejamento": "veu",
    "papagaio de papel": "papagaio",
    "parque": "jardim",
    "pastor de ovelhas": "pastor",
    "pe descalco": "pe",
    "pescador": "pesca",
    "polifemo": "ciclope",
    "porco domestico": "porco",
    "pote de barro": "jarra",
    "psittacidae": "papagaio",
    "putto": "crianca",
    "quarto": "camara",
    "reflexao especular": "espelho",
    "relva": "erva",
    "ressurreicao de jesus": "ressurreicao",
    "sao joao batista como uma crianca": "crianca",
    "sibila de cumas": "sibila",
    "sibila eritreia": "sibila",
    "soldado": "guerra",
    "topless": "nudez",
    "torre eiffel": "torre",
    "tres reis magos": "mago",
    "tumba": "tumulo",
    "veleiro": "barca",
    "virgem maria": "virgem",
})

# Palavras ambíguas em português (ex.: "canto" = canção ou esquina; "arco" = arma ou arquitetura): nunca ligar.
AMBIGUAS = {"banco", "corte", "canto", "arco", "arcos", "disco", "antigo", "antigos", "antiga", "antigas", "cor", "dia", "assento"}

def acha_verbete(rotulo):
    r = norm(rotulo)
    if r in AMBIGUAS:
        return None
    for c in [ALIAS.get(r, r)] + singular(r):
        c = ALIAS.get(c, c)
        if c in verbetes:
            return c
    return None

# ---------- O Homem e seus Símbolos ----------
homem = {}
ht = open(homem_p, encoding="utf-8-sig").read()
for n, corpo in blocos(ht, r"\n\s*Trecho (\d+) — "):
    homem[n] = {"titulo": corpo.split("\n", 1)[0].strip(), "texto": corpo}

# "homem" nas obras (Wikidata) é a figura masculina: só liga aos trechos em que "homem" = masculino,
# não aos que falam do homem como humanidade (ex.: "Não foi o homem que criou o espírito").
HOMEM_MASCULINO = {"homem": {31, 337}, "oc": {164, 212}}

# Títulos em que a palavra é metáfora, nome próprio ou falso cognato (revisão manual de 12/12):
# não ligam a obras que retratam a coisa. Chave = palavra normalizada (sem acento).
EXCLUIR = {
    "oc5": {85: {"fumaca"}, 212: {"ponte", "pontes"}, 111: {"animal"}, 158: {"animal"}, 183: {"animal"}, 116: {"caminho"}, 265: {"raio", "raios"}, 243: {"olho", "olhos"}, 18: {"mundo"}, 48: {"mundo"}, 53: {"mundo"}, 117: {"mundo"}, 263: {"mundo"}, 275: {"mundo"}, 291: {"mundo"}, 125: {"nome"}, 293: {"nome"}, 16: {"forca"}, 87: {"forca"}, 95: {"forca"}, 119: {"forca"}, 231: {"bencao"}},
    "homem": {1: {"arvore"}, 43: {"ferro"}, 91: {"cabeca"}, 126: {"juizo"}, 147: {"azul", "barba"},
              182: {"deserto"}, 259: {"chave", "chaves"}, 266: {"espelho"}, 278: {"forca"}, 284: {"dente", "dentes"},
              340: {"braco", "bracos"}, 341: {"forca", "forcas"}, 354: {"chave", "chaves"}, 73: {"cinza"}, 80: {"forca"}},
    "oc": {11: {"martelo"}, 23: {"face", "faces"}, 71: {"estrela"}, 72: {"ascensao"}, 100: {"casa"}, 132: {"faca"},
           143: {"face", "faces"}, 164: {"esfera"}, 235: {"deus"}, 279: {"fonte"}, 360: {"amor"}},
    "oc12": {10: {"casa"}, 21: {"arvore", "folha", "folhas"}, 25: {"pelo"}, 41: {"iris"}, 65: {"virgem"}, 83: {"pelo"}, 96: {"igreja"}, 110: {"olhar"}, 112: {"animals", "animal"}, 116: {"leite"}, 132: {"pontos", "ponto"}, 159: {"animals", "animal"}, 168: {"montes", "monte"}, 176: {"mundo"}, 191: {"cristal"}, 194: {"pelo"}, 208: {"nome", "nomes"}, 236: {"presente"}, 275: {"pelo"}, 278: {"virgem"}, 292: {"nome", "nomes"}, 304: {"pelo"}, 317: {"saba"}, 328: {"presente"}, 343: {"virgem", "virgem maria", "madona e o menino"}, 348: {"leda"}, 352: {"leda"}, 353: {"pelo"}, 358: {"criacao", "historia da criacao no genesis"}, 369: {"pelo"}, 373: {"corda"}, 380: {"virgem", "virgem maria", "madona e o menino"}, 387: {"circulos", "circunferencia"}, 395: {"virgem", "virgem maria", "madona e o menino"}, 396: {"pelo"}, 401: {"campo agricola"}, 403: {"pelo"}, 408: {"pelo"}, 411: {"virgem", "virgem maria", "madona e o menino"}, 414: {"virgem", "virgem maria", "madona e o menino"}, 432: {"mundo"}, 440: {"monte fuji"}, 444: {"animals"}, 450: {"forca"}, 451: {"forca"}, 461: {"virgem", "virgem maria", "madona e o menino"}, 465: {"criacao", "historia da criacao no genesis"}, 517: {"forca"}, 526: {"mundo"}, 539: {"tempo"}, 542: {"biblia"}},
}

def _ok(livro, n, chave):
    return chave not in EXCLUIR[livro].get(n, set())

def homem_para(chave):
    if len(chave) < 4:
        return []
    if chave == "homem":
        return sorted(HOMEM_MASCULINO["homem"])
    rx = re.compile(r"\b" + re.escape(chave) + r"s?\b")
    return [n for n, h in sorted(homem.items()) if rx.search(norm(h["titulo"])) and _ok("homem", n, chave)]

# ---------- OC 9/1 (Os Arquétipos e o Inconsciente Coletivo) ----------
oc = {}
if oc91_p:
    for n, corpo in blocos(open(oc91_p, encoding="utf-8-sig").read().replace("\r", ""), r"\n\s*Trecho (\d+) — "):
        oc[n] = {"titulo": corpo.split("\n", 1)[0].strip(), "texto": corpo}

def oc_para(chave):
    if len(chave) < 4:
        return []
    if chave == "homem":
        return sorted(n for n in HOMEM_MASCULINO["oc"] if n in oc)
    rx = re.compile(r"\b" + re.escape(chave) + r"s?\b")
    return [n for n, h in sorted(oc.items()) if rx.search(norm(h["titulo"])) and _ok("oc", n, chave)]

# ---------- OC 12 (Psicologia e Alquimia) ----------
oc12 = {}
if oc12_p:
    for n, corpo in blocos(open(oc12_p, encoding="utf-8-sig").read().replace("\r", ""), r"\n\s*Trecho (\d+) — "):
        oc12[n] = {"titulo": corpo.split("\n", 1)[0].strip(), "texto": corpo}

def oc12_para(chave):
    if len(chave) < 4 or chave == "homem":
        return []
    rx = re.compile(r"\b" + re.escape(chave) + r"s?\b")
    return [n for n, h in sorted(oc12.items()) if rx.search(norm(h["titulo"])) and _ok("oc12", n, chave)]

# ---------- OC 5 (Símbolos da Transformação) ----------
oc5 = {}
if oc5_p:
    for n, corpo in blocos(open(oc5_p, encoding="utf-8-sig").read().replace("\r", ""), r"\n\s*Trecho (\d+) — "):
        oc5[n] = {"titulo": corpo.split("\n", 1)[0].strip(), "texto": corpo}

def oc5_para(chave):
    if len(chave) < 4 or chave == "homem":
        return []
    rx = re.compile(r"\b" + re.escape(chave) + r"s?\b")
    return [n for n, h in sorted(oc5.items()) if rx.search(norm(h["titulo"])) and _ok("oc5", n, chave)]

# ---------- O Livro dos Símbolos (Taschen/ARAS): liga pelo nome do verbete ----------
tas = {}; tas_v = collections.defaultdict(list)
if tas_p:
    for n, corpo in blocos(open(tas_p, encoding="utf-8-sig").read().replace("\r", ""), r"\n\s*Trecho (\d+) — "):
        mv = re.search(r"verbete (.+?) \(pp?\.", corpo)
        cit_t = re.search(r'Citação completa:\s*"?(.*?)"?\s*(?:\n\s*\n|\Z)', corpo, re.S)
        tas[n] = {"titulo": corpo.split("\n", 1)[0].strip(), "texto": corpo, "cit": cit_t.group(1).strip() if cit_t else "",
                  "verbete": mv.group(1).strip() if mv else ""}
        if mv:
            for parte in re.split(r"/|,| e | ou ", mv.group(1)):
                nk = norm(parte)
                for forma in {nk, *singular(nk)}:
                    if forma and n not in tas_v[forma]:
                        tas_v[forma].append(n)

# Verbetes que só existem no Livro dos Símbolos passam a valer para ligar obras.
so_tas = set(); _verb_dic = set(verbetes)
for forma, ns_t in list(tas_v.items()):
    # "cinzas" não vira verbete próprio se o singular ("cinza") já é verbete do Dicionário: liga ao do Dicionário,
    # que também traz os trechos do Livro dos Símbolos (tas_v guarda as duas formas).
    if forma not in verbetes and len(forma) >= 3 and forma not in AMBIGUAS and not any(x in _verb_dic for x in singular(forma)):
        verbetes[forma] = []; so_tas.add(forma)
        nome_verbete[forma] = tas[ns_t[0]]["verbete"].title()

def tas_para(chave):
    return sorted(tas_v.get(chave, []))

# ---------- Acervo ----------
acv = json.load(open(acervo_p, encoding="utf-8"))
obras = [(a, o) for a, v in acv["artistas"].items() for o in v["obras"]]

# No título: palavras genéricas, números, inglês que coincide com verbete e nomes de lugar.
TITULO_FORA = {"retrato", "estudo", "paisagem", "natureza", "sem", "titulo", "composicao", "vista",
    "are", "atenas", "alem", "espaco", "construcao", "elementos", "capa", "campo", "campos", "dias", "anos", "ano",
    "um", "uma", "dois", "duas", "tres", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze",
    "treze", "catorze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove", "vinte", "cem", "mil",
    "pelo", "pela", "pelos", "pelas", "para", "com", "sua", "seu", "fim"}

def termos_do_titulo(t):
    """n-gramas do título (3, 2 e 1 palavras) que batem com um verbete; palavras ambíguas ficam de fora."""
    orig = re.findall(r"[A-Za-zÀ-ÿ]+(?:[-'][A-Za-zÀ-ÿ]+)*", t or "")
    pal = [norm(w) for w in orig]
    usados, out = set(), []
    for tam in (3, 2, 1):
        for i in range(len(pal) - tam + 1):
            if any(j in usados for j in range(i, i + tam)):
                continue
            g = " ".join(pal[i:i + tam])
            if (tam == 1 and len(g) < 3) or g in TITULO_FORA:
                continue
            k = acha_verbete(" ".join(orig[i:i + tam]))
            if k:
                out.append((" ".join(orig[i:i + tam]), k))
                # Expressão que só existe no Livro dos Símbolos ("nascer do sol") não tira as palavras dela
                # do Dicionário: "sol" continua ligando a SOL.
                if not (tam > 1 and k in so_tas):
                    usados.update(range(i, i + tam))
    return out

titulo_lig = 0; obras_tit = set(); obras_sem_r_tit = set()
lig, sem = [], collections.defaultdict(list)
obras_ligadas = set(); obras_com_r = 0; elementos_total = 0
for artista, o in obras:
    itens = [x.strip() for x in (o.get("r") or "").split(",") if x.strip()]
    link = (f"https://www.wikidata.org/wiki/{o['q']}" if re.fullmatch(r"Q\d+", o.get("q") or "") else (o.get("refs") or [""])[0])
    ja = set()
    if itens:
        obras_com_r += 1
    pares = []
    for it in itens:
        elementos_total += 1
        k = acha_verbete(it)
        if not k:
            sem[it].append(f"{artista}, {o.get('t','')}")
            continue
        pares.append((it, k, False))
        # Item com expressão só do Livro dos Símbolos ("nascer do sol"): liga também as palavras que são verbete do Dicionário.
        if k in so_tas and " " in k:
            for w in re.findall(r"[A-Za-zÀ-ÿ]+", it):
                kw = acha_verbete(w) if len(w) >= 3 and norm(w) not in TITULO_FORA else None
                if kw and kw != k and kw not in so_tas:
                    pares.append((it, kw, True))
    for it, k, extra in pares:
        if extra and nome_verbete[k] in ja:
            continue
        ns = verbetes[k]
        hs = homem_para(k)
        d0 = dic[ns[0]] if ns else {"titulo": tas[tas_para(k)[0]]["titulo"] + " (O Livro dos Símbolos)", "cit": tas[tas_para(k)[0]]["cit"]}
        n0 = ns[0] if ns else "T" + str(tas_para(k)[0])
        ja.add(nome_verbete[k])
        lig.append([o.get("q", ""), o.get("t", ""), artista, o.get("a", ""), o.get("m", ""), "Wikidata (retrata)", it, nome_verbete[k],
                    "; ".join(f"{n} — {dic[n]['titulo']}" for n in ns),
                    f"{n0} — {d0['titulo']}: " + (d0["cit"][:400] + ("…" if len(d0["cit"]) > 400 else "")),
                    "; ".join(f"{n} — {homem[n]['titulo']}" for n in hs), "; ".join(f"{n} — {oc[n]['titulo']}" for n in oc_para(k)), "; ".join(f"{n} — {oc12[n]['titulo']}" for n in oc12_para(k)), "; ".join(f"{n} — {oc5[n]['titulo']}" for n in oc5_para(k)), "; ".join(f"{n} — {tas[n]['titulo']}" for n in tas_para(k)), link])
        obras_ligadas.add(o.get("q") or o.get("t"))
    # Remissões pelo título da obra (mesmo critério estrito)
    for termo, k in []:  # o título não liga mais obra a verbete (Arthur, 15/12); era termos_do_titulo(o.get("t", ""))
        if nome_verbete[k] in ja:
            continue
        ja.add(nome_verbete[k])
        ns = verbetes[k]; hs = homem_para(k); d0 = dic[ns[0]] if ns else {"titulo": tas[tas_para(k)[0]]["titulo"] + " (O Livro dos Símbolos)", "cit": tas[tas_para(k)[0]]["cit"]}; n0 = ns[0] if ns else "T" + str(tas_para(k)[0])
        lig.append([o.get("q", ""), o.get("t", ""), artista, o.get("a", ""), o.get("m", ""), "Título da obra", termo, nome_verbete[k],
                    "; ".join(f"{n} — {dic[n]['titulo']}" for n in ns),
                    f"{n0} — {d0['titulo']}: " + (d0["cit"][:400] + ("…" if len(d0["cit"]) > 400 else "")),
                    "; ".join(f"{n} — {homem[n]['titulo']}" for n in hs), "; ".join(f"{n} — {oc[n]['titulo']}" for n in oc_para(k)), "; ".join(f"{n} — {oc12[n]['titulo']}" for n in oc12_para(k)), "; ".join(f"{n} — {oc5[n]['titulo']}" for n in oc5_para(k)), "; ".join(f"{n} — {tas[n]['titulo']}" for n in tas_para(k)), link])
        titulo_lig += 1
        obras_tit.add(o.get("q") or o.get("t"))
        if not itens: obras_sem_r_tit.add(o.get("q") or o.get("t"))

# ---------- Obras mais citadas nos trechos ----------
textos = [("Dicionário", n, norm(d["texto"])) for n, d in dic.items()] + [("Homem", n, norm(h["texto"])) for n, h in homem.items()] + [("OC", n, norm(h["texto"])) for n, h in oc.items()] + [("OC12", n, norm(h["texto"])) for n, h in oc12.items()] + [("OC5", n, norm(h["texto"])) for n, h in oc5.items()] + [("Taschen", n, norm(h["texto"])) for n, h in tas.items()]
cit = []
for artista, o in obras:
    sobren = norm(artista).split()[-1]
    titulos = {norm(o.get("t", "")), norm(o.get("en", ""))}
    titulos = {t for t in titulos if len(t) >= 8 or len(t.split()) >= 2}
    if not titulos:
        continue
    achados = []
    for livro, n, tx in textos:
        if sobren in tx.split() and any(re.search(r"\b" + re.escape(t) + r"\b", tx) for t in titulos):
            achados.append({"Dicionário": "D", "Homem": "H", "OC": "J", "OC12": "A", "OC5": "S", "Taschen": "T"}[livro] + str(n))
    if achados:
        cit.append([len(achados), o.get("t", ""), artista, o.get("a", ""), o.get("q", ""), ", ".join(achados)])
cit.sort(key=lambda x: -x[0])

# ---------- Planilha ----------
wb = Workbook()
ws = wb.active; ws.title = "Resumo"
hoje = datetime.date.today().isoformat()
res = [["Índice Cruzado — Acervo completo", ""], ["Gerado em", hoje],
       ["Trechos do Dicionário lidos", f"{len(dic)} (até o nº {max(dic)}; verbetes {len(verbetes)})"],
       ["Trechos de O Homem e seus Símbolos lidos", len(homem)],
       ["Trechos do OC 9/1 (Os Arquétipos e o Inconsciente Coletivo) lidos", len(oc)],
       ["Trechos do OC 12 (Psicologia e Alquimia) lidos", len(oc12)],
       ["Trechos do OC 5 (Símbolos da Transformação) lidos", len(oc5)],
       ["Trechos de O Livro dos Símbolos (Taschen/ARAS) lidos", len(tas)],
       ["Verbetes que só existem no Livro dos Símbolos (ligam obras também)", len(so_tas)],
       ["Obras no acervo", len(obras)], ["Obras com lista do que retratam (Wikidata)", obras_com_r],
       ["Obras com ao menos 1 elemento ligado (total)", len(obras_ligadas | obras_tit)],
       ["  … pelo Wikidata (retrata)", len(obras_ligadas)],
       ["Elementos (obra × item) no total", elementos_total], ["Elementos ligados a verbete", len(lig)],
       ["Itens distintos sem verbete (aba à parte)", len(sem)],
       ["Obras citadas nos trechos (aba Obras mais citadas)", len(cit)],
       ["Regra", "Só ligação exata (ou plural/sinônimo seguro) entre o item do Wikidata e o nome do verbete. O resto fica na aba Sem verbete."],
       ["Fonte do elemento", "Página do Wikidata da obra (P180, retrata, ou o próprio título registrado lá)."],
       ["Significado", "Do próprio trecho do Dicionário (primeiro trecho do verbete)."]]
for r in res: ws.append(r)
w2 = wb.create_sheet("Ligações")
w2.append(["Q", "Obra", "Artista", "Ano", "Museu", "Origem", "Elemento", "Verbete do Dicionário", "Trechos do Dicionário (nº — título)",
           "Significado (segundo o trecho)", "Trechos de O Homem e seus Símbolos", "Trechos do OC 9/1", "Trechos do OC 12", "Trechos do OC 5", "Trechos de O Livro dos Símbolos", "Fonte do elemento"])
for r in lig: w2.append(r)
w3 = wb.create_sheet("Sem verbete")
w3.append(["Elemento (Wikidata)", "Nº de obras", "Exemplos"])
for it, lst in sorted(sem.items(), key=lambda x: -len(x[1])):
    w3.append([it, len(lst), "; ".join(lst[:3])])
w4 = wb.create_sheet("Obras mais citadas")
w4.append(["Posição", "Nº de trechos", "Obra", "Artista", "Ano", "Q", "Trechos (D = Dicionário, H = O Homem, J = OC 9/1, A = OC 12, S = OC 5, T = O Livro dos Símbolos)"])
for i, r in enumerate(cit[:200], 1): w4.append([i] + r)
wb.save(out)
print(json.dumps({"trechos_dic": len(dic), "max": max(dic), "verbetes": len(verbetes), "homem": len(homem), "oc91": len(oc), "oc12": len(oc12), "oc5": len(oc5), "taschen": len(tas), "obras_com_r": obras_com_r,
                  "obras_ligadas": len(obras_ligadas), "elementos": elementos_total, "ligados": len(lig), "sem_distintos": len(sem),
                  "obras_citadas": len(cit), "titulo_lig": titulo_lig, "verbetes_so_taschen": len(so_tas), "lig_so_taschen": sum(1 for r in lig if not r[8]), "obras_tit": len(obras_tit), "obras_sem_r_tit": len(obras_sem_r_tit)}, ensure_ascii=False))
