#!/usr/bin/env python3
"""Baixa a miniatura de cada obra do acervo ampliado (Wikimedia Commons, 250 px),
grava em src/miniaturas/<QID>.webp (largura 220 px) e mede a cor de fundo e a paleta
(src/miniaturas/cores.json). Roda no GitHub Actions antes de compilar o instalador, com cache
entre os builds: argumentos = pausa em segundos e minutos de trabalho por rodada.
Ritmo educado: uma requisição por vez, com pausa; respeita 429 esperando mais."""
import io, json, os, re, sys, time, statistics, hashlib, urllib.parse, urllib.request
from PIL import Image
sys.path.insert(0, 'ferramentas')
from gerar_acervo import thumb, hexc

UA = {'User-Agent': 'AtelierPsi/1.0 (thumbnail cache for a desktop catalog; https://github.com/guilhermesofe/ateli-psi)'}
# o Art Institute of Chicago pede que programas se identifiquem neste cabeçalho (documentação da API do museu)
UA_AIC = {**UA, 'AIC-User-Agent': 'AtelierPsi (desktop art catalog; https://github.com/guilhermesofe/ateli-psi)'}
cab = lambda url: UA_AIC if 'artic.edu' in url else UA
P, DIR = 'src/acervo-ampliado.json', 'src/miniaturas'
PAUSA = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
LIMITE = float(sys.argv[2]) * 60 if len(sys.argv) > 2 else 1e9   # minutos de trabalho por rodada (no CI)
CORES = os.path.join(DIR, 'cores.json')
SEM = os.path.join(DIR, 'sem-imagem.json')   # obras que nenhuma fonte entrega: o app não as mostra


def candidatos(o):
    """Fontes, na ordem: miniatura do museu/Commons; se falhar, outros tamanhos e o redirecionador do Commons
    (que acha arquivos renomeados e gera miniaturas de imagens enormes)."""
    u = []
    if o.get('imgm') or o.get('img'):
        for x in (o.get('imgm'), o.get('img')):
            if x and 'artic.edu/iiif' in x:
                for w in ('843', '400', '1686'): u.append(re.sub(r'/full/[^/]+/', '/full/%s,/' % w, x))
                u.append(re.sub(r'/full/[^/]+/', '/full/!400,400/', x))
            elif x: u.append(x)
    if o.get('f'):
        u += [thumb(o['f'], 250), thumb(o['f'], 330), thumb(o['f'], 500),
              'https://commons.wikimedia.org/wiki/Special:FilePath/%s?width=330' % urllib.parse.quote(o['f'])]
    return list(dict.fromkeys(u))


def cores(im):
    W, H = im.size; px = im.load(); b = max(2, min(W, H) // 12)
    borda = [px[x, y] for x in range(W) for y in list(range(b)) + list(range(H - b, H))] + [px[x, y] for y in range(H) for x in list(range(b)) + list(range(W - b, W))]
    fundo = [statistics.median(c[i] for c in borda) for i in range(3)]
    q = im.resize((80, max(1, int(80 * H / W)))).quantize(colors=12, method=Image.Quantize.MEDIANCUT); pal = q.getpalette(); out, esc = [], []
    for _, i in sorted(q.getcolors(), reverse=True):
        c = pal[i * 3:i * 3 + 3]
        if all(sum((a - b) ** 2 for a, b in zip(c, e)) > 1600 for e in esc): esc.append(c); out.append(hexc(c))
        if len(out) == 5: break
    return hexc(fundo), out


def main():
    os.makedirs(DIR, exist_ok=True); t0 = time.time()
    d = json.load(open(P, encoding='utf-8')); obras = [o for a in d['artistas'].values() for o in a['obras']] + [c for c in d['curadas'].values() if c.get('f')]
    obras = sorted((o for o in obras if o.get('q') and (o.get('f') or o.get('imgm'))), key=lambda o: not o.get('imgm'))   # museus (mandalas) primeiro
    # mutirão: SHARD/NSHARD dividem as obras entre várias máquinas (cada uma pega a sua parte)
    ns, sh = int(os.environ.get('NSHARD', '1')), int(os.environ.get('SHARD', '0'))
    if ns > 1: obras = [o for o in obras if int(hashlib.md5(o['q'].encode()).hexdigest(), 16) % ns == sh]
    try: cor = json.load(open(CORES, encoding='utf-8'))
    except Exception: cor = {}
    try: sem = set(json.load(open(SEM, encoding='utf-8')))
    except Exception: sem = set()
    feitas = erros = 0; espera = PAUSA
    for k, o in enumerate(obras):
        arq = os.path.join(DIR, o['q'] + '.webp')
        if os.path.exists(arq) and o['q'] in cor:
            continue
        if time.time() - t0 > LIMITE:
            print('tempo da rodada esgotado; continua no próximo build', flush=True); break
        ok = False; definitivo = True
        for url in candidatos(o):
            for tent in range(6):
                try:
                    raw = urllib.request.urlopen(urllib.request.Request(url, headers=cab(url)), timeout=40).read()
                    im = Image.open(io.BytesIO(raw)).convert('RGB')
                    bg, pal = cores(im); cor[o['q']] = [bg, pal]
                    im.thumbnail((220, 330)); im.save(arq, 'WEBP', quality=72, method=6)
                    feitas += 1; espera = max(PAUSA, espera * .9); ok = True; break
                except Exception as e:
                    s = str(e)
                    if '429' in s or 'timed out' in s:
                        espera = min(60, espera * 2 + 5); time.sleep(espera); continue
                    if not any(c in s for c in ('400', '403', '404', '410', '422', 'cannot identify')): definitivo = False
                    print('falhou', o['q'], url[:70], s[:50], flush=True); break
            if ok: break
            time.sleep(PAUSA)
        if ok: sem.discard(o['q'])
        else:
            erros += 1; print('erro', o['q'], 'sem imagem em nenhuma fonte' if definitivo else 'falha de rede', flush=True)
            if definitivo: sem.add(o['q'])
        time.sleep(espera)
        if k % 100 == 0:
            json.dump(cor, open(CORES, 'w', encoding='utf-8'), separators=(',', ':'))
            json.dump(sorted(sem), open(SEM, 'w', encoding='utf-8'))
            print(k, '/', len(obras), 'feitas', feitas, 'erros', erros, 'pausa', round(espera, 1), flush=True)
    json.dump(cor, open(CORES, 'w', encoding='utf-8'), separators=(',', ':'))
    json.dump(sorted(sem), open(SEM, 'w', encoding='utf-8'))
    print('sem imagem em nenhuma fonte (o app esconde):', len(sem), flush=True)
    print('FIM', feitas, 'miniaturas;', erros, 'erros')


if __name__ == '__main__':
    main()
