#!/usr/bin/env python3
"""STORY EXAMPLE: the SFX track of "Samson and the Pillars" (11_moses_plagues). Real CC0 / CC BY recordings (Openverse, in
public/02_fe_del_mundo/sfx_sources/, credits in CREDITS.md there) placed on story moments taken from the REAL word timings
(words.json + timeline.ts), ducked up to 5 dB under the narrator (if voice.wav exists).
Writes public/02_fe_del_mundo/sfx.wav (48 kHz stereo, voice length) and sfx_cues.json beside this file.
usage (from the code folder):  python src/videos/11_moses_plagues/sfx_cues.py [--gaps]
--gaps lists the pauses in the narration (good spots for a sound under a voice).
For your own story: copy this file, change ID, the sound files and the "story accents" block (T(shot, word) = time of a word)."""
import json, re, subprocess, sys, random
import numpy as np
SR = 48000
import os
ID = '11_moses_plagues'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..')).replace(os.sep, '/')
A = ROOT + f'/public/{ID}/sfx_sources/'
W = json.load(open(ROOT + f'/public/{ID}/words.json', encoding='utf-8'))
ts = open(ROOT + f'/src/videos/{ID}/timeline.ts', encoding='utf-8').read()
SHOT = json.loads(re.search(r'SHOT_REAL[^=]*= (\{.*?\});', ts).group(1))
END = float(re.search(r'END_REAL = ([0-9.]+)', ts).group(1))
order = sorted(SHOT, key=SHOT.get)
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

def T(shot, word, n=1, edge='s'):
    a = SHOT[shot]; i = order.index(shot); b = SHOT[order[i + 1]] if i + 1 < len(order) else END
    hits = [w for w in W if a - 0.05 <= w['s'] < b and norm(w['w']) == norm(word)]
    if len(hits) < n: raise SystemExit(f'no word {word!r} #{n} in {shot}')
    return hits[n - 1][edge]

if '--gaps' in sys.argv:
    for p, q in zip(W, W[1:]):
        if q['s'] - p['e'] > 0.35: print(f"{p['e']:6.2f}-{q['s']:6.2f}  gap {q['s'] - p['e']:.2f}  after {p['w']!r}")
    sys.exit()

_cache = {}
def load(name):
    if name not in _cache:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', A + name, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        _cache[name] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _cache[name]
db = lambda x: 10 ** (x / 20)
out = np.zeros((int(END * SR) + SR, 2), np.float32)
log = []

def place(name, t, peak=None, rms=None, sl=None, fade_in=0.005, fade_out=0.05, length=None, pan=0.0, rate=1.0, anchor='start', tag=''):
    """put a slice of a recording at t (seconds). peak/rms: target dBFS of the slice. anchor 'peak' puts its loudest 20 ms on t."""
    x = load(name)
    if sl: x = x[int(sl[0] * SR): int((sl[0] + sl[1]) * SR)]
    if rate != 1.0:   # simple resample = pitch+speed (varies repeated takes)
        idx = np.arange(0, len(x) - 1, rate); x = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1).astype(np.float32)
    if length:   # loop with crossfade up to length
        L = int(length * SR); xf = min(int(0.4 * SR), len(x) // 3); y = x.copy()
        while len(y) < L:
            r = np.linspace(0, 1, xf)[:, None]; y[-xf:] = y[-xf:] * (1 - r) + x[:xf] * r; y = np.concatenate([y, x[xf:]])
        x = y[:L]
    x = x.copy(); n = len(x)
    trim = TRIM.get(tag, 0)
    if peak is not None: peak += (ACC if tag != 'crickets' else 6) + trim
    if rms is not None: rms += AMB + trim
    if peak is not None: x *= db(peak) / max(1e-6, np.abs(x).max())
    if rms is not None: x *= db(rms) / max(1e-6, np.sqrt((x ** 2).mean()))
    fi, fo = max(1, int(fade_in * SR)), max(1, int(fade_out * SR))
    x[:fi] *= np.linspace(0, 1, fi)[:, None]; x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if pan: x[:, 0] *= min(1, 1 - pan); x[:, 1] *= min(1, 1 + pan)
    off = 0.0
    if anchor == 'peak':
        e = np.convolve(np.abs(x).max(1), np.ones(960) / 960, 'same'); off = e.argmax() / SR
    s = int((t - off) * SR)
    if s < 0: x = x[-s:]; s = 0
    e = min(len(out), s + len(x)); out[s:e] += x[: e - s]
    log.append({'t': round(t, 2), 'sound': name, 'tag': tag, 'len': round(n / SR, 2), 'peak_db': peak, 'rms_db': rms})

ACC, AMB = 0, 0
TRIM = {'hall heart': -1, 'frogs': -4, 'flies': -5, 'hail': -10, 'locusts': -7, 'goshen wind': 2, 'night wind': -2, 'desert wind': -4, 'people walk': -4, 'whip crack': 7, 'staff drops': 12, 'magicians staffs': 14, 'their snakes': 8, 'court gasps': 3, 'gasp blood': 1, 'sick animal': 9, 'thunder': -1, 'fire': -10, 'lamb': 10}
random.seed(11)
# ---- ambience (beds) ----
HALL = [('hook', 'blood'), ('heart', 'lamb')]
for a, b in HALL:
    place('murmur.mp3', SHOT[a], rms=-42, sl=(random.uniform(0, 8), min(14.5, SHOT[b] - SHOT[a])), fade_in=0.2, fade_out=0.3, tag='hall ' + a)
place('wind.mp3', T('who', 'and'), rms=-42, sl=(0.3, 2.8), fade_in=0.1, fade_out=0.3, tag='brick field wind')
place('birds.mp3', SHOT['blood'], rms=-40, sl=(1.0, SHOT['frogs'] - SHOT['blood']), fade_in=0.2, fade_out=0.3, tag='river birds')
place('frogs.mp3', SHOT['frogs'], rms=-30, sl=(5.0, SHOT['sick'] - SHOT['frogs']), fade_in=0.1, fade_out=0.4, tag='frogs')
place('flies.mp3', T('frogs', 'lice') - 0.1, rms=-36, sl=(0.0, 1.3), fade_in=0.2, fade_out=0.2, tag='lice')
place('flies.mp3', T('frogs', 'swarms') - 0.1, rms=-30, sl=(0.0, SHOT['sick'] - T('frogs', 'swarms') + 0.1), fade_in=0.2, fade_out=0.4, tag='flies')
place('wind.mp3', SHOT['sick'], rms=-42, sl=(0.2, 4.1), fade_in=0.2, fade_out=0.3, tag='sick wind')
place('hail.mp3', SHOT['hail'], rms=-30, sl=(10.0, T('hail', 'locusts') - SHOT['hail'] + 0.3), fade_in=0.05, fade_out=0.4, tag='hail')
place('locusts.mp3', T('hail', 'locusts') - 0.2, rms=-30, sl=(5.0, SHOT['dark'] - T('hail', 'locusts') + 0.2), fade_in=0.3, fade_out=0.4, tag='locusts')
place('wind.mp3', SHOT['dark'], rms=-40, sl=(0.2, 2.7), fade_in=0.4, fade_out=0.3, tag='dark wind')
place('wind.mp3', SHOT['lamb'], rms=-44, sl=(0.2, 5.8), fade_in=0.3, fade_out=0.3, tag='goshen wind')
for k in range(2):
    place('wind.mp3', SHOT['night'] + k * 2.9, rms=-42, sl=(0.2, 3.0), fade_in=0.4, fade_out=0.4, tag='night wind')
place('wind.mp3', T('end', 'walked'), rms=-42, sl=(0.2, 4.0), fade_in=0.2, fade_out=1.2, tag='desert wind')
place('steps.mp3', T('end', 'walked'), rms=-32, sl=(30.0, 4.0), fade_in=0.2, fade_out=0.6, tag='people walk')
# ---- story accents ----
place('bass-hit.mp3', T('hook', 'no'), peak=-19, tag='said no')
place('steps.mp3', SHOT['go'], rms=-33, sl=(12.0, 1.7), fade_in=0.1, fade_out=0.3, tag='walk in')
place('swing.mp3', T('who', 'harder') - 0.2, peak=-22, tag='whip crack')
place('stone-drop.mp3', T('staff', 'threw') + 0.2, peak=-22, rate=0.9, tag='staff drops')
place('hiss.mp3', T('staff', 'snake') - 0.3, peak=-20, sl=(0.0, 1.5), fade_out=0.4, tag='snake')
place('stone-drop.mp3', T('staff', 'did') + 0.1, peak=-24, rate=1.1, tag='magicians staffs')
place('hiss.mp3', T('staff', 'same') - 0.1, peak=-23, rate=1.15, sl=(0.5, 1.2), fade_out=0.3, tag='their snakes')
place('deep-whoosh.mp3', T('staff', 'swallowed'), peak=-21, anchor='peak', rate=0.8, fade_out=0.4, tag='swallowed')
place('gasp.mp3', T('staff', 'theirs'), peak=-25, tag='court gasps')
place('bass-hit.mp3', T('blood', 'struck'), peak=-19, tag='God struck')
place('deep-whoosh.mp3', T('blood', 'turned'), peak=-22, anchor='peak', rate=0.65, fade_out=0.5, tag='turns to blood')
place('gasp.mp3', T('blood', 'blood') + 0.2, peak=-24, tag='gasp blood')
place('sheep.mp3', T('sick', 'sick') - 0.1, peak=-27, rate=0.7, tag='sick animal')
place('thunder.mp3', SHOT['hail'] + 0.1, peak=-17, sl=(0.0, 3.0), fade_out=0.8, tag='thunder')
place('fire-soft.mp3', SHOT['hail'] + 0.3, rms=-34, sl=(10.0, 2.6), fade_in=0.2, fade_out=0.4, tag='fire')
place('deep-whoosh.mp3', T('dark', 'darkness'), peak=-21, anchor='peak', rate=0.6, fade_out=0.6, tag='darkness falls')
place('bass-hit.mp3', T('heart', 'hard'), peak=-19, tag='heart hard')
place('sheep.mp3', SHOT['lamb'] + 1.0, peak=-28, rate=1.2, pan=-0.2, tag='lamb')
place('deep-whoosh.mp3', T('night', 'died'), peak=-26, anchor='peak', rate=0.55, fade_out=0.8, tag='midnight')
place('sparkle.mp3', T('night', 'passed') - 0.2, rms=-27, sl=(0.0, 2.4), fade_out=0.8, tag='passed over')
place('bass-hit.mp3', T('end', 'go'), peak=-19, tag='Go!')
place('deep-whoosh.mp3', T('end', 'red'), peak=-23, anchor='peak', rate=0.7, fade_out=0.6, tag='red sea')
place('bass-hit.mp3', T('end', 'next'), peak=-19, tag='next')
# ---- duck under the narrator (up to 5 dB, 30 ms attack / 350 ms release) ----
VOICE = ROOT + f'/public/{ID}/voice.wav'
if not os.path.exists(VOICE): print('no voice.wav yet: SFX not ducked (make the voice first for the real mix)')
else:
  raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', VOICE, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
  v = np.frombuffer(raw, np.float32); hop = 480
  rms = np.array([np.sqrt((v[i:i + hop] ** 2).mean() + 1e-12) for i in range(0, len(v), hop)])
  active = (20 * np.log10(rms) > -40).astype(float); g = np.ones_like(active); cur = 1.0
  for i, a in enumerate(active):
      tgt = db(-5) if a else 1.0; k = 0.28 if tgt < cur else 0.028; cur += (tgt - cur) * k; g[i] = cur
  gain = np.interp(np.arange(len(out)), np.arange(len(g)) * hop, g, right=1.0).astype(np.float32)
  out *= gain[:, None]
out = out[: int(round(END * SR))]
pk = np.abs(out).max()
if pk > db(-3): out *= db(-3) / pk
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2').tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', ROOT + f'/public/{ID}/sfx.wav'], input=pcm, check=True)
json.dump(log, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx_cues.json'), 'w'), indent=1)
print('cues', len(log), '(crickets', sum(1 for c in log if c['tag'] == 'crickets'), ') peak', round(20 * np.log10(np.abs(out).max()), 1), 'dBFS  len', round(len(out) / SR, 2))
