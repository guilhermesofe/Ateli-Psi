"""Afixos do português para leitura contextual e busca.

decompor("sincericídio") -> base 'sincer', sufixo '-cídio' (morte/destruição/excesso que mata)
expandir("sincero") -> formas derivadas a procurar (sinceridade, sincericídio, insincero...)
"""
import re, unicodedata

def norm(s):
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9 -]+", "", s).strip()

PREFIXOS = {  # forma normalizada: sentido
    "anti": "contra, oposição", "contra": "oposição", "des": "negação, reversão", "in": "negação",
    "im": "negação", "i": "negação", "a": "privação, ausência", "an": "privação",
    "auto": "de si mesmo", "hiper": "excesso", "super": "excesso, acima", "sobre": "acima, excesso",
    "hipo": "falta, abaixo", "sub": "abaixo, insuficiência", "ultra": "além, excesso", "extra": "além de",
    "pre": "antes", "pos": "depois", "re": "repetição, retorno", "trans": "através, além",
    "inter": "entre", "intra": "dentro", "co": "junto", "con": "junto", "com": "junto",
    "semi": "metade", "pseudo": "falso", "proto": "primeiro, primordial", "arqui": "primeiro, superior",
    "neo": "novo", "pan": "tudo, todos", "poli": "muitos", "mono": "um só", "uni": "um só",
    "bi": "dois", "tri": "três", "tetra": "quatro", "multi": "muitos", "macro": "grande",
    "micro": "pequeno", "mega": "grande", "meta": "além, reflexão sobre", "para": "ao lado, desvio",
    "dis": "dificuldade, separação", "mal": "mal, defeito", "bem": "bem", "ex": "fora, antigo",
    "entre": "no meio", "retro": "para trás", "infra": "abaixo", "andro": "homem", "gino": "mulher",
    "teo": "deus", "psico": "alma, mente", "necro": "morte", "eco": "casa, ambiente",
}
SUFIXOS = {
    "cidio": "morte, destruição de (ou excesso que fere: sincericídio = sinceridade que mata)",
    "cida": "que mata", "fobia": "medo, aversão", "fobo": "que teme", "filia": "amor, atração",
    "filo": "que ama", "mania": "obsessão, excesso", "maniaco": "obcecado", "latria": "adoração",
    "logia": "estudo, discurso", "grafia": "escrita, descrição", "ismo": "doutrina, tendência, excesso",
    "ista": "adepto", "ite": "inflamação, excesso", "ose": "estado, doença", "ice": "qualidade (às vezes pejorativa)",
    "dade": "qualidade", "idade": "qualidade", "ez": "qualidade", "eza": "qualidade", "ura": "resultado, estado",
    "mento": "ação, resultado", "cao": "ação, resultado", "agem": "ação, conjunto", "ancia": "estado",
    "encia": "estado", "vel": "possibilidade", "oso": "cheio de", "osa": "cheia de", "ento": "cheio de",
    "udo": "provido em excesso", "inho": "diminutivo, afeto", "inha": "diminutivo", "zinho": "diminutivo",
    "ao": "aumentativo", "ona": "aumentativo", "issimo": "superlativo", "ear": "ação repetida",
    "ejar": "ação repetida", "izar": "tornar", "ificar": "tornar", "ecer": "tornar-se, começar",
    "eiro": "agente, lugar, árvore", "ario": "agente, lugar", "dor": "agente", "tor": "agente",
    "fagia": "comer", "cracia": "poder", "patia": "sentimento, doença", "algia": "dor",
    "mancia": "adivinhação", "gonia": "origem, geração", "morfo": "forma", "teca": "coleção",
}
# terminações que voltam à palavra base (sinceridade/sincero, luxúria/luxo...)
_BASES = ["o", "a", "e", "idade", "eza", "ia", "ismo", ""]

def decompor(palavra):
    w = norm(palavra); pre = suf = None
    for s in sorted(SUFIXOS, key=len, reverse=True):
        if w.endswith(s) and len(w) - len(s) >= 3:
            suf, w = s, w[: -len(s)]; break
    for p in sorted(PREFIXOS, key=len, reverse=True):
        if w.startswith(p) and len(w) - len(p) >= 3:
            pre, w = p, w[len(p):]; break
    w = re.sub(r"[ie]$", "", w) if suf and len(w) > 4 else w   # sincer-i-cídio -> sincer
    return {"palavra": palavra, "prefixo": pre, "base": w, "sufixo": suf,
            "sentido": "; ".join(x for x in [PREFIXOS.get(pre), SUFIXOS.get(suf)] if x)}

def radical(palavra):
    return decompor(palavra)["base"]

def mesma_familia(a, b):
    ra, rb = radical(a), radical(b)
    return len(ra) >= 3 and (ra == rb or ra.startswith(rb) or rb.startswith(ra)) and abs(len(ra) - len(rb)) <= 2

def expandir(palavra):
    r = radical(palavra)
    formas = {r + b for b in _BASES} | {r + "i" + s for s in SUFIXOS} | {r + s for s in SUFIXOS}
    formas |= {p + f for p in ("in", "des", "auto", "hiper", "anti") for f in list(formas)[:8]}
    return sorted(formas)

if __name__ == "__main__":
    for w in ["sincericídio", "autoerotismo", "hipersensibilidade", "necrofilia", "desencantamento", "teogonia", "androginia"]:
        print(decompor(w))
    print(mesma_familia("sincericídio", "sinceridade"), mesma_familia("luxúria", "luz"))
