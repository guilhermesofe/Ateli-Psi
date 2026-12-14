"""Gera molduras realistas (perfil entalhado + luz de cima-esquerda + textura) em PNG para border-image (9 fatias)
e anéis para tondos. Saída: src/molduras/<tipo>.png e <tipo>_tondo.png"""
import numpy as np, os
from PIL import Image, ImageFilter
OUT = 'src/molduras'; os.makedirs(OUT, exist_ok=True)
R = np.random.default_rng(7)
# perfis: lista de (largura relativa, altura inicial, altura final, forma) do lado de fora para dentro
PERFIS = {
 'dourada': [(.10,.2,.9,'arco'),(.18,.9,.6,'cove'),(.10,.6,.95,'arco'),(.30,.7,.7,'plano'),(.14,.7,1.,'arco'),(.18,.6,.2,'cove')],
 'ornada':  [(.08,.2,.9,'arco'),(.10,.9,.7,'cove'),(.36,.7,.7,'orn'),(.08,.7,1.,'arco'),(.12,.9,.5,'cove'),(.10,.6,.9,'contas'),(.16,.5,.2,'cove')],
 'madeira': [(.12,.2,.9,'arco'),(.40,.9,.6,'cove'),(.20,.6,.6,'plano'),(.10,.6,.9,'arco'),(.18,.5,.2,'cove')],
 'prata':   [(.12,.2,.9,'arco'),(.30,.9,.5,'cove'),(.28,.5,.5,'plano'),(.12,.5,.9,'arco'),(.18,.6,.2,'cove')],
 'moderna': [(.30,.4,1.,'arco'),(.40,1.,1.,'plano'),(.30,1.,.4,'arco')],
}
COR = {'dourada':((176,138,70),(232,198,120),(80,56,24),'ouro'),'ornada':((170,130,62),(236,204,128),(72,50,20),'ouro'),
       'madeira':((70,46,30),(122,88,58),(28,18,12),'madeira'),'prata':((150,150,146),(222,222,216),(60,60,58),'metal'),
       'moderna':((196,188,172),(232,226,214),(130,124,112),'liso')}
W = {'dourada':40,'ornada':52,'madeira':40,'prata':36,'moderna':16}

def perfil(tipo, n):
    seg = PERFIS[tipo]; tot = sum(s[0] for s in seg); h = []; orn = []
    for w, a, b, f in seg:
        k = max(2, round(w / tot * n)); t = np.linspace(0, 1, k, endpoint=False)
        if f == 'arco': v = a + (b - a) * np.sin(t * np.pi / 2)
        elif f == 'cove': v = a + (b - a) * (1 - np.cos(t * np.pi / 2))
        elif f == 'contas': v = a + (b - a) * t + .08 * np.abs(np.sin(t * np.pi * 3))
        else: v = a + (b - a) * t
        h += list(v); orn += [f == 'orn'] * k
    h = np.array(h[:n] + [h[-1]] * (n - len(h))); orn = np.array(orn[:n] + [False] * (n - len(orn)))
    return h, orn

def tex(tipo, shape, ao_longo):
    kind = COR[tipo][3]; z = np.zeros(shape)
    if kind == 'madeira':
        fib = np.array(Image.fromarray((R.random((shape[0], 8)) * 255).astype('uint8')).resize((shape[1], shape[0]), Image.BICUBIC)) / 255 - .5
        z = fib * .9 + R.normal(0, .06, shape)
    elif kind == 'ouro':
        z = np.array(Image.fromarray((R.random(shape) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))) / 255 - .5
        z = z * 1.2 + R.normal(0, .06, shape)
    elif kind == 'metal': z = np.sin(ao_longo * 3.1) * .05 + R.normal(0, .07, shape)
    else: z = R.normal(0, .03, shape)
    return z

def sombreia(tipo, h, dh, lado, orn_mask, ao_longo):
    base, alto, baixo, _ = COR[tipo]
    # normal do perfil: inclinação dh ao longo da largura; o lado define a direção (luz vinda de cima-esquerda)
    lx, ly = {'top': (0, -1), 'bottom': (0, 1), 'left': (-1, 0), 'right': (1, 0)}[lado]
    luz = np.array([-.55, -.75]); luz /= np.linalg.norm(luz)
    inc = np.clip(-dh * len(PERFIS[tipo]) * 9, -1.2, 1.2)  # inclinação da face (normalizada pela largura)
    nx, ny = lx * inc, ly * inc
    tom = {'top': .14, 'left': .08, 'right': -.12, 'bottom': -.2}[lado]
    d = np.clip(.62 + tom + .55 * (nx * luz[0] + ny * luz[1]), 0, 1.4)
    d = d + tex(tipo, d.shape, ao_longo) * .35
    if orn_mask.any():                                   # faixa ornamental: folhas em relevo (ondas repetidas)
        rel = (np.sin(ao_longo * .9) * np.cos(np.linspace(0, np.pi, d.shape[1]))[None, :] if lado in ('top', 'bottom') else 0)
        d = np.where(orn_mask, d + .35 * np.sin(ao_longo * .9 + np.arange(d.shape[1])[None, :] * .5 if lado in ('top','bottom') else ao_longo * .9 + np.arange(d.shape[0])[:, None] * .5), d)
    d = d * (.55 + .45 * h)                               # fundos dos vãos mais escuros
    c0, c1, c2 = (np.array(x, float) for x in (baixo, base, alto))
    t = np.clip(d, 0, 1.4)[..., None]
    rgb = np.where(t < .7, c0 + (c1 - c0) * (t / .7), c1 + (c2 - c1) * np.clip((t - .7) / .5, 0, 1))
    return np.clip(rgb, 0, 255)

def moldura(tipo, S=4):
    w = W[tipo] * S; N = 3 * w + 2                        # quadro: w borda, centro pequeno
    h, orn = perfil(tipo, w); dh = np.gradient(h)
    img = np.zeros((N, N, 4)); Y, X = np.mgrid[0:N, 0:N]
    dist = {'top': Y, 'bottom': N - 1 - Y, 'left': X, 'right': N - 1 - X}
    # cada pixel pertence ao lado mais próximo (cantos em meia-esquadria)
    stack = np.stack([dist[k] for k in ('top', 'bottom', 'left', 'right')]); lado_i = stack.argmin(0); dmin = stack.min(0)
    dentro = dmin < w
    for i, lado in enumerate(('top', 'bottom', 'left', 'right')):
        m = (lado_i == i) & dentro
        idx = np.clip(dmin, 0, w - 1)
        ao = (X if lado in ('top', 'bottom') else Y).astype(float)
        rgb = sombreia(tipo, h[idx], dh[idx], lado, orn[idx], ao)
        img[m, :3] = rgb[m]; img[m, 3] = 255
    # sombra interna sobre a obra (rebaixo) e linha escura no canto da esquadria
    im = Image.fromarray(img.astype('uint8'), 'RGBA').resize((N // S, N // S), Image.LANCZOS)
    im.save(f'{OUT}/{tipo}.png', optimize=True); return N // S, W[tipo]

def tondo(tipo, S=4, D=220):
    w = W[tipo] * S * 1.0; N = D * S; c = (N - 1) / 2; Y, X = np.mgrid[0:N, 0:N]
    r = np.hypot(X - c, Y - c); ang = np.arctan2(Y - c, X - c)
    h, orn = perfil(tipo, int(w)); dh = np.gradient(h)
    k = np.clip((N / 2 - r).astype(int), 0, int(w) - 1); m = (r <= N / 2) & (r > N / 2 - w)
    luz = np.array([-.55, -.75]); luz /= np.linalg.norm(luz)
    inc = np.clip(-dh[k] * len(PERFIS[tipo]) * 9, -1.2, 1.2); nx, ny = np.cos(ang) * inc, np.sin(ang) * inc
    tom = -(np.cos(ang) * -.55 + np.sin(ang) * -.75) * .0 + (-np.sin(ang) * .16 - np.cos(ang) * .06)
    d = np.clip(.62 + tom + .55 * (nx * luz[0] + ny * luz[1]), 0, 1.4) + tex(tipo, r.shape, ang * 60) * .3
    d = d * (.55 + .45 * h[k]); base, alto, baixo, _ = COR[tipo]
    c0, c1, c2 = (np.array(x, float) for x in (baixo, base, alto)); t = d[..., None]
    rgb = np.where(t < .7, c0 + (c1 - c0) * (t / .7), c1 + (c2 - c1) * np.clip((t - .7) / .5, 0, 1))
    out = np.zeros((N, N, 4)); out[m, :3] = np.clip(rgb[m], 0, 255); out[m, 3] = 255
    Image.fromarray(out.astype('uint8'), 'RGBA').resize((D, D), Image.LANCZOS).save(f'{OUT}/{tipo}_tondo.png', optimize=True)

for t in PERFIS:
    print(t, moldura(t))
tondo('dourada'); tondo('madeira')
