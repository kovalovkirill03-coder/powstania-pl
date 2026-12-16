#!/usr/bin/env python3
"""Builds web/js/sfxdata.js (base64 mp3 samples) from the CC0 source recordings listed in web/CREDITS.md.
usage: make_sfx.py <dir with the unpacked downloads>"""
import sys, subprocess, base64, json, os, glob
import numpy as np
D, SR = sys.argv[1], 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web', 'js', 'sfxdata.js')
L = D + '/fa/Prepared SFX Library/'
rs = np.random.RandomState(7)

def rd(f, rate=1.0):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(int(SR / rate)), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(p.stdout, 'f4').copy()

def onsets(x, gap=.6, thr=.35):
    n = SR // 200; e = np.array([abs(x[i:i + n]).max() for i in range(0, len(x), n)]); out = []; lim = thr * e.max()
    for i, v in enumerate(e):
        if v > lim and (not out or (i * n - out[-1]) / SR > gap): out.append(i * n)
    return out

def fin(x, sec, fade=.5):
    x = x[:int(sec * SR)].copy(); k = int(len(x) * fade); x[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
    x[:30] *= np.linspace(0, 1, 30); return x / abs(x).max() * .9

def shots(f, sec, rate=1.0, n=9):
    x = rd(f, rate); pre = int(.004 * SR); return [fin(x[max(0, o - pre):], sec) for o in onsets(x)[:n]]

def burst(src, count, step, tail):
    y = np.zeros(int((count * step + tail) * SR) + SR)
    for i in range(count):
        s = src[rs.randint(len(src))] * (.85 + .15 * rs.rand()); p = int((i * step + rs.normal(0, .0025) + .01) * SR); y[p:p + len(s)] += s
    return fin(np.tanh(y * 1.1), count * step + tail, .35)

def lay(*xs):
    n = max(len(x) for x, _ in xs); y = np.zeros(n)
    for x, g in xs: y[:len(x)] += x * g
    return y / abs(y).max() * .95

def volley(src, guns, sig, sec):
    # many barrels almost at once: one ragged crash, no countable shots; farther men sound duller and quieter
    y = np.zeros(int((sec + 1) * SR))
    for i in range(guns):
        x = src[rs.randint(len(src))]; far = rs.rand(); k = int(1 + far * 14); x = np.convolve(x, np.ones(k) / k)[:len(x)]
        st = .92 + .16 * rs.rand(); x = np.interp(np.arange(0, len(x) - 1, st), np.arange(len(x)), x)
        p = int((.02 + abs(rs.normal(0, sig))) * SR); y[p:p + len(x)] += x * (1 - .6 * far)
    y = y / abs(y).max(); return fin(np.tanh(y * 2.2), sec, .6)

mosin = shots(L + 'Mosin Nagant/M_26P.wav', 1.1); mosin2 = shots(L + 'Mosin Nagant/M_21P.wav', .9)
spring = shots(L + '1917/B_24P.wav', 1.2)
S = {'rifle': mosin[:3] + mosin2[:2] + spring[:2]}
gun = shots(L + 'Model 12/K_17P.wav', 1.3, .78) + shots(L + 'Model 12/K_22P.wav', 1.0, .72)
S['musket'] = gun[:4] + shots(L + 'Marlin 336/I_22P.wav', .9, .7)[:1]
S['musketV'] = [volley(S['musket'], g, .035, 1.7) for g in (34, 28, 40)]
S['rifleV'] = [volley(S['rifle'], g, .045, 1.5) for g in (16, 12, 20)]
S['mg'] = [burst(mosin2 + mosin[:3], n, .105, .6) for n in (6, 8, 7)]
S['mg42'] = [burst(mosin2 + mosin[:3], n, .05, .6) for n in (13, 17)]
smg = rd(L + 'Carl Gustav M45/G_35P.wav'); S['smg'] = [fin(smg[o:], 1.3, .25) for o in onsets(smg, 2)[:2]]
boomy, crack = fin(rd(D + '/cannon_fire_0.ogg'), 2.0), [fin(rd(D + f'/x_bang/cannon_0{i}.ogg'), 1.2) for i in (2, 4, 1)]
S['cannon'] = [lay((boomy, 1), (c, .7)) for c in crack]
how = fin(rd(D + '/cannon_hit_cannon_1.ogg'), 1.8); S['howitzer'] = [lay((how, 1), (crack[0], .6)), lay((boomy, .8), (how, .6), (crack[2], .5))]
S['boom'] = [fin(rd(D + '/Chunky%20Explosion.mp3'), 2.2), lay((fin(rd(D + '/NenadSimic%20-%20Muffled%20Distant%20Explosion.wav'), 2), .9), (fin(rd(D + '/x_bang/bang_06.ogg'), 1.3), .6)), fin(rd(D + '/cannon_hit_0.ogg'), 2.4)]
S['sword'] = [fin((lambda x: x[max(0, onsets(x)[0] - 400):])(rd(f)), .7) for f in sorted(glob.glob(D + '/x_sword_clash*/*.ogg'))[:7]]
S['arrow'] = [fin(rd(D + f'/x_swishes/swishes/swish-{i}.wav'), .5) for i in (3, 7, 10)]
c = rd(D + '/crowd_shouting_0.ogg'); S['shout'] = []
for t in (1, 9, 18):
    x = fin(c[int(t * SR):], 2.2, .5); k = int(.15 * SR); x[:k] *= np.linspace(0, 1, k); S['shout'].append(x)
def gallop(hoofs, riders, sec):
    # a squadron: every rider has an own pace and phase, three beats and a pause per stride; swells in and dies away
    y = np.zeros(int((sec + 1) * SR))
    for r in range(riders):
        T = .46 + .05 * rs.rand(); t = rs.rand() * T; g = .35 + .65 * rs.rand(); k = int(2 + 22 * rs.rand())
        while t < sec:
            for d, v in ((0, .7), (.2, .85), (.4, 1)):
                x = hoofs[rs.randint(len(hoofs))]; st = .72 + .2 * rs.rand(); x = np.interp(np.arange(0, len(x) - 1, st), np.arange(len(x)), x); x = np.convolve(x, np.ones(k) / k)[:len(x)]
                p = int((t + d * T + abs(rs.normal(0, .008))) * SR); y[p:p + len(x)] += x * g * v
            t += T
    y = np.tanh(y / abs(y).max() * 1.8); n = int(.3 * SR); y[:n] *= np.linspace(.15, 1, n); return fin(y, sec, .45)
h = rd(D + '/Trot.ogg'); hoofs = [fin(h[max(0, o - 200):], .13, .6) for o in onsets(h, .12, .3)]
S['horse'] = [gallop(hoofs, r, 2.1) for r in (9, 12, 10)]

tot, out = 0, {}
for k, v in S.items():
    out[k] = []
    for x in v:
        b = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', '-map_metadata', '-1', '-f', 'mp3', '-'], input=x.astype('f4').tobytes(), capture_output=True, check=True).stdout
        tot += len(b); out[k].append(base64.b64encode(b).decode())
    print(k, len(v), [round(len(x) / SR, 2) for x in v])
open(OUT, 'w').write('// generated by tools/make_sfx.py from CC0 recordings (see CREDITS.md)\nconst SFX_DATA = ' + json.dumps(out) + ';\n')
print('kB', tot // 1024)
