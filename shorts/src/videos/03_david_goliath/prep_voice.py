"""Join the two AI voice files, cap every pause, speed up gently, normalise -> public/<id>/voice.wav
Run from code/ (shorts/):  python src/videos/03_david_goliath/prep_voice.py [max_pause] [target_s]"""
import subprocess, sys, numpy as np, wave, os
ID = '03_david_goliath'; P = f'public/{ID}'
MAXP = float(sys.argv[1]) if len(sys.argv) > 1 else 0.40   # longest pause kept (s)
TARGET = float(sys.argv[2]) if len(sys.argv) > 2 else 64.5  # wanted length (s)
SR = 48000

def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def cap_pauses(a, maxp, thr_db=-40, win=0.01):
    n = int(SR * win); m = len(a) // n
    rms = np.sqrt((a[:m * n].reshape(m, n) ** 2).mean(1) + 1e-12)
    quiet = 20 * np.log10(rms) < thr_db
    out, i, keep = [], 0, int(maxp / win)
    while i < m:
        j = i
        while j < m and quiet[j] == quiet[i]: j += 1
        if quiet[i]:
            k = min(j - i, keep if (i > 0 and j < m) else 5)   # 0.05 s at the very start / end
            h = k // 2                                           # keep both edges of the pause
            seg = np.concatenate([a[i * n:(i + h) * n], a[(j - (k - h)) * n:j * n]])
        else:
            seg = a[i * n:j * n]
        out.append(seg); i = j
    return np.concatenate(out)

a = np.concatenate([cap_pauses(load(f'{P}/voice_raw.mp3'), MAXP),
                    np.zeros(int(SR * MAXP), np.float32),
                    cap_pauses(load(f'{P}/voice_raw2.mp3'), MAXP)])
tight = len(a) / SR
tempo = min(1.10, max(1.0, tight / TARGET))
tmp = f'{P}/_tight.f32'; a.tofile(tmp)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp,
                '-af', f'atempo={tempo:.4f},loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '1',
                f'{P}/voice.wav'], check=True)
os.remove(tmp)
w = wave.open(f'{P}/voice.wav'); final = w.getnframes() / w.getframerate()
print(f'raw 69.79+15.26 s -> pauses<= {MAXP}s: {tight:.2f} s -> atempo {tempo:.3f} -> voice.wav {final:.2f} s')
