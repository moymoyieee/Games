#!/usr/bin/env python3
"""STORY EXAMPLE: the SFX track of "Samson and the Pillars" (10_moses_bush). Real CC0 / CC BY recordings (Openverse, in
public/02_fe_del_mundo/sfx_sources/, credits in CREDITS.md there) placed on story moments taken from the REAL word timings
(words.json + timeline.ts), ducked up to 5 dB under the narrator (if voice.wav exists).
Writes public/02_fe_del_mundo/sfx.wav (48 kHz stereo, voice length) and sfx_cues.json beside this file.
usage (from the code folder):  python src/videos/10_moses_bush/sfx_cues.py [--gaps]
--gaps lists the pauses in the narration (good spots for a sound under a voice).
For your own story: copy this file, change ID, the sound files and the "story accents" block (T(shot, word) = time of a word)."""
import json, re, subprocess, sys, random
import numpy as np
SR = 48000
import os
ID = '10_moses_bush'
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
TRIM = {'voice': 5, 'beating 1': 5, 'beating 2': 6, 'Moses sees': 5, 'falls': 6, 'sheep': 4, 'sheep 2': 2, 'Moses! Moses!': 3, 'now go': 3, 'staff drops': 5, 'palace court': 4, 'midian wind': 4, 'walk to the bush': -2, 'walk to Egypt': -2}
random.seed(10)
# ---- ambience (beds) ----
MOUNT = [('hook', 'recap'), ('bush', 'end')]
for a, b in MOUNT:
    place('fire-soft.mp3', SHOT[a], rms=-38, sl=(random.uniform(0, 20), SHOT[b] - SHOT[a]), fade_in=0.3, fade_out=0.4, tag='bush fire ' + a)
    for k in range(int((SHOT[b] - SHOT[a]) / 5.5) + 1):
        t0 = SHOT[a] + k * 5.5; place('wind.mp3', t0, rms=-44, sl=(0.2, min(5.9, SHOT[b] - t0)), fade_in=0.3, fade_out=0.3, tag='mountain wind')
place('murmur.mp3', SHOT['recap'], rms=-40, sl=(1.0, T('recap', 'but') - SHOT['recap']), fade_in=0.2, fade_out=0.2, tag='palace court')
place('wind.mp3', T('recap', 'but'), rms=-42, sl=(0.5, SHOT['flee'] - T('recap', 'but')), fade_in=0.2, fade_out=0.3, tag='brick field wind')
place('murmur.mp3', SHOT['flee'], rms=-42, sl=(8.0, T('flee', 'so') - SHOT['flee']), fade_in=0.2, fade_out=0.2, tag='palace 2')
place('wind.mp3', T('flee', 'so'), rms=-42, sl=(0.3, 5.5), fade_in=0.2, fade_out=0.5, tag='desert wind')
place('wind.mp3', SHOT['shepherd'], rms=-44, sl=(0.3, SHOT['bush'] - SHOT['shepherd']), fade_in=0.3, fade_out=0.3, tag='midian wind')
place('wind.mp3', SHOT['end'], rms=-42, sl=(0.2, 5.9), fade_in=0.3, fade_out=1.2, tag='road wind')
# ---- story accents ----
place('deep-whoosh.mp3', T('hook', 'voice'), peak=-22, anchor='peak', rate=0.7, fade_out=0.5, tag='voice')
place('swing.mp3', T('recap', 'beating'), peak=-22, tag='beating 1')
place('swing.mp3', T('recap', 'beating') + 0.5, peak=-24, rate=1.08, tag='beating 2')
place('gasp.mp3', T('recap', 'saw'), peak=-24, tag='Moses sees')
place('steps.mp3', SHOT['kill'], rms=-30, rate=1.3, sl=(20.0, 0.5), fade_in=0.02, fade_out=0.1, tag='Moses rushes')
place('stone-drop.mp3', T('kill', 'killed') + 0.25, peak=-20, rate=0.6, tag='falls')
place('steps.mp3', T('kill', 'hid'), rms=-31, sl=(40.0, 1.0), fade_in=0.05, fade_out=0.3, tag='sand')
place('bass-hit.mp3', T('flee', 'dead'), peak=-20, tag='wanted dead')
place('steps.mp3', T('flee', 'so') + 0.1, rms=-30, rate=1.35, sl=(10.0, 2.6), fade_in=0.05, fade_out=0.4, tag='Moses runs')
place('sparkle.mp3', T('shepherd', 'married'), rms=-27, sl=(0.0, 1.2), fade_out=0.4, tag='married')
place('sheep.mp3', T('shepherd', 'sheep') - 0.2, peak=-24, pan=0.3, tag='sheep')
place('steps.mp3', SHOT['bush'] + 0.1, rms=-32, sl=(50.0, 2.2), fade_in=0.1, fade_out=0.4, tag='walk to the bush')
place('sheep.mp3', SHOT['bush'] + 0.6, peak=-27, rate=1.1, pan=-0.4, tag='sheep 2')
place('sparkle.mp3', T('bush', 'burn'), rms=-26, sl=(0.0, 1.4), fade_out=0.5, tag='not burned')
place('deep-whoosh.mp3', T('call', 'moses'), peak=-22, anchor='peak', rate=0.7, fade_out=0.4, tag='Moses! Moses!')
place('deep-whoosh.mp3', T('holy', 'take'), peak=-25, anchor='peak', rate=0.75, fade_out=0.4, tag='take off')
place('bass-hit.mp3', T('holy', 'holy'), peak=-22, tag='holy ground')
place('deep-whoosh.mp3', T('send', 'go'), peak=-24, anchor='peak', rate=0.75, fade_out=0.4, tag='now go')
place('sparkle.mp3', T('who', 'with'), rms=-26, sl=(0.0, 1.4), fade_out=0.5, tag='I will be with you')
place('stone-drop.mp3', T('staff', 'throw') + 0.25, peak=-22, rate=0.9, tag='staff drops')
place('hiss.mp3', T('staff', 'snake') - 0.2, peak=-19, sl=(0.0, 1.8), fade_out=0.4, tag='snake')
place('gasp.mp3', T('staff', 'snake') + 0.1, peak=-25, rate=0.9, tag='Moses jumps')
place('steps.mp3', SHOT['end'] + 0.2, rms=-33, sl=(30.0, 4.5), fade_in=0.3, fade_out=0.6, tag='walk to Egypt')
place('bass-hit.mp3', T('end', 'plagues'), peak=-19, tag='next: plagues')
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
