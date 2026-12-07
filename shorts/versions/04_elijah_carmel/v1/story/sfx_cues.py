#!/usr/bin/env python3
"""STORY EXAMPLE: the SFX track of "Fire from Heaven" (04_elijah_carmel). Real CC0 / CC BY recordings (Openverse, in
public/02_fe_del_mundo/sfx_sources/, credits in CREDITS.md there) placed on story moments taken from the REAL word timings
(words.json + timeline.ts), ducked up to 5 dB under the narrator (if voice.wav exists).
Writes public/02_fe_del_mundo/sfx.wav (48 kHz stereo, voice length) and sfx_cues.json beside this file.
usage (from the code folder):  python src/videos/04_elijah_carmel/sfx_cues.py [--gaps]
--gaps lists the pauses in the narration (good spots for a sound under a voice).
For your own story: copy this file, change ID, the sound files and the "story accents" block (T(shot, word) = time of a word)."""
import json, re, subprocess, sys, random
import numpy as np
SR = 48000
import os
ID = '04_elijah_carmel'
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
# per-cue trims from the measured level against the voice (target: accents 7-14 dB under, beds 20-28 under)
TRIM = {'fire crackle': -3, 'rain': -5, 'fire from heaven whoosh': 12, 'dry crow': 13, 'bull moo': 1, 'nothing crow': 9, 'water pour 1': 13, 'water pour 2': 16,
        'trench full splash': 13, 'fire falls': -4, 'fire impact': -4, 'people gasp': -3, 'tiny cloud': 17, 'rain joy': 4,
        'prophets chant': 11, 'dance stomp': 7, 'dance chant': 6, 'altar stones': 11}
random.seed(5)
fr = 1 / 30
# ---- ambience (beds) ----
place('wind.mp3', 0.0, rms=-42, length=SHOT['rain'] + 0.4, fade_in=0.3, fade_out=0.8, tag='mountain wind')
fe = T('fire', 'fell')
place('fire-crackle.mp3', fe, rms=-36, sl=(20.0, SHOT['cloud'] - fe + 1.0), fade_in=0.2, fade_out=1.2, tag='fire crackle')
ra = T('rain', 'rained')
place('rain.mp3', ra - 0.4, rms=-34, length=END - ra + 0.4, fade_in=0.5, fade_out=1.0, tag='rain')
# ---- story accents ----
place('bass-hit.mp3', T('hook', 'one'), peak=-18, tag='450 vs one')
place('deep-whoosh.mp3', T('hook', 'fire'), peak=-24, anchor='peak', fade_out=0.3, tag='fire from heaven whoosh')
place('crow.mp3', T('drought', 'rain', edge='e') + 0.05, peak=-24, sl=(0.0, 1.4), fade_out=0.3, pan=-0.3, tag='dry crow')
place('moo.mp3', T('challenge', 'bulls') + 0.1, peak=-22, fade_out=0.4, pan=0.2, tag='bull moo')
sh = T('shout', 'shouted')
for i, t in enumerate(np.arange(sh, SHOT['nothing'] - 0.3, 0.62)):
    place('chant-hey.mp3', t, peak=-22 + random.uniform(-2, 1), rate=random.uniform(0.92, 1.08), pan=random.uniform(-0.4, 0.4), tag='prophets chant')
place('crow.mp3', SHOT['nothing'] + 0.25, peak=-20, sl=(0.0, 1.6), fade_out=0.3, tag='nothing crow')
for i, t in enumerate(np.arange(SHOT['dance'] + 0.1, T('dance', 'still') - 0.2, 0.42)):
    place('stomp.mp3', t, peak=-21 + random.uniform(-2, 1), rate=random.uniform(0.9, 1.1), pan=random.uniform(-0.5, 0.5), tag='dance stomp')
    if i % 2 == 0: place('chant-hey.mp3', t + 0.1, peak=-25 + random.uniform(-2, 1), rate=random.uniform(0.95, 1.1), pan=random.uniform(-0.4, 0.4), tag='dance chant')
bl, so = T('water', 'built'), T('water', 'soaked')
for i, t in enumerate(np.linspace(bl - 0.1, so - 0.15, 9)):
    place('stone-drop.mp3', t, peak=-20 + random.uniform(-2, 1), rate=random.uniform(0.85, 1.15), tag='altar stones')
place('water-pour.mp3', so, peak=-20, sl=(1.0, 2.0), fade_in=0.05, fade_out=0.4, tag='water pour 1')
place('water-pour.mp3', T('water', 'twelve'), peak=-20, sl=(4.0, 2.2), fade_in=0.05, fade_out=0.4, tag='water pour 2')
place('splash.mp3', T('water', 'full'), peak=-20, sl=(0.0, 1.4), fade_out=0.4, tag='trench full splash')
place('fire-whoosh.mp3', fe, peak=-15, anchor='peak', fade_out=0.6, tag='fire falls')
place('bass-hit.mp3', fe + 0.15, peak=-15, tag='fire impact')
place('gasp.mp3', fe + 0.5, peak=-22, tag='people gasp')
place('crowd-cheer.mp3', T('people', 'lord') - 0.1, peak=-22, fade_in=0.1, fade_out=0.5, tag='the LORD he is God')
place('sparkle.mp3', T('cloud', 'tiny'), peak=-26, sl=(0.0, 1.8), fade_out=0.6, tag='tiny cloud')
place('thunder.mp3', SHOT['rain'] + 0.05, peak=-16, sl=(0.0, 3.5), fade_out=0.8, tag='thunder')
place('crowd-cheer.mp3', ra + 0.4, peak=-21, fade_in=0.1, fade_out=0.6, tag='rain joy')
place('bass-hit.mp3', T('end', 'over'), peak=-17, tag='game over hit')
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
