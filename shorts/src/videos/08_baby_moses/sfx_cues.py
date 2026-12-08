#!/usr/bin/env python3
"""STORY EXAMPLE: the SFX track of "Samson and the Pillars" (08_baby_moses). Real CC0 / CC BY recordings (Openverse, in
public/02_fe_del_mundo/sfx_sources/, credits in CREDITS.md there) placed on story moments taken from the REAL word timings
(words.json + timeline.ts), ducked up to 5 dB under the narrator (if voice.wav exists).
Writes public/02_fe_del_mundo/sfx.wav (48 kHz stereo, voice length) and sfx_cues.json beside this file.
usage (from the code folder):  python src/videos/08_baby_moses/sfx_cues.py [--gaps]
--gaps lists the pauses in the narration (good spots for a sound under a voice).
For your own story: copy this file, change ID, the sound files and the "story accents" block (T(shot, word) = time of a word)."""
import json, re, subprocess, sys, random
import numpy as np
SR = 48000
import os
ID = '08_baby_moses'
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
TRIM = {}
random.seed(8)
# ---- ambience (beds) ----
place('murmur.mp3', 0.0, rms=-40, length=SHOT['born'], fade_in=0.3, fade_out=0.5, tag='palace court')
place('birds.mp3', SHOT['born'], rms=-40, sl=(0.0, SHOT['reeds'] - SHOT['born']), fade_in=0.5, fade_out=0.4, tag='home birds')
place('water.mp3', SHOT['reeds'], rms=-40, sl=(2.0, SHOT['name'] - SHOT['reeds']), fade_in=0.4, fade_out=0.5, tag='river')
place('birds.mp3', SHOT['reeds'] + 0.5, rms=-47, sl=(0.0, 12.0), fade_in=0.6, fade_out=0.8, tag='river birds')
place('birds.mp3', SHOT['mother'], rms=-46, sl=(0.5, SHOT['name'] - SHOT['mother']), fade_in=0.5, fade_out=0.5, tag='river birds 2')
place('murmur.mp3', SHOT['name'], rms=-39, sl=(8.0, SHOT['end'] - SHOT['name']), fade_in=0.3, fade_out=0.4, tag='palace 2')
place('water.mp3', SHOT['end'], rms=-38, sl=(25.0, END - SHOT['end']), fade_in=0.4, fade_out=1.0, tag='evening river')
# ---- story accents ----
place('bass-hit.mp3', T('law', 'thrown'), peak=-20, tag='the order')
place('deep-whoosh.mp3', T('basket', 'basket'), peak=-20, anchor='peak', rate=1.1, fade_out=0.3, tag='basket made')
place('deep-whoosh.mp3', T('reeds', 'among'), peak=-26, anchor='peak', rate=0.9, fade_out=0.3, tag='set afloat')
place('steps.mp3', SHOT['princess'] + 0.3, rms=-30, sl=(3.0, 2.4), fade_in=0.05, fade_out=0.4, tag='princess walks')
place('steps.mp3', T('found', 'sent'), rms=-30, sl=(12.0, 1.2), fade_in=0.05, fade_out=0.3, tag='maid fetches')
place('babycry.mp3', T('cry', 'baby') - 0.1, peak=-15, sl=(0.0, 2.8), fade_out=0.6, tag='baby cries')
place('steps.mp3', T('sister', 'ran'), rms=-28, rate=1.25, sl=(5.0, 1.0), fade_in=0.05, fade_out=0.2, tag='sister runs')
place('steps.mp3', SHOT['mother'] + 0.2, rms=-30, rate=1.15, sl=(30.0, 1.6), fade_in=0.05, fade_out=0.3, tag='bring mother')
place('sparkle.mp3', T('mother', 'mother'), rms=-26, sl=(0.0, 1.4), fade_out=0.5, tag='own mother')
place('coins.mp3', T('paid', 'pay'), rms=-27, sl=(1.5, 1.0), fade_out=0.3, tag='pay')
place('coins.mp3', T('paid', 'paid'), rms=-27, sl=(1.5, 1.0), fade_out=0.3, tag='got paid')
place('sparkle.mp3', T('name', 'moses'), rms=-26, sl=(0.0, 1.4), fade_out=0.5, tag='named Moses')
place('sparkle.mp3', T('end', 'god'), rms=-24, sl=(0.0, 1.6), fade_out=0.6, tag='God saved him')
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
