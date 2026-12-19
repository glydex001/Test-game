#!/usr/bin/env python3
"""Synthesises every sound in the game (engines, tyres, wind, clicks) — no recordings, no music."""
import numpy as np, wave, os, sys
SR = 44100
OUT = sys.argv[1] if len(sys.argv) > 1 else '../game/assets/audio'
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(42)

def save(name, x, peak=0.9):
    x = np.asarray(x, dtype=np.float64)
    m = np.abs(x).max()
    if m > 0: x = x / m * peak
    with wave.open(os.path.join(OUT, name + '.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())

def lowpass(x, fc, order=2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / fc) ** (2 * order)); return np.fft.irfft(X, len(x))

def highpass(x, fc, order=2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 - 1 / np.sqrt(1 + (f / fc) ** (2 * order)); return np.fft.irfft(X, len(x))

def bandpass(x, lo, hi): return highpass(lowpass(x, hi), lo)

def loop_noise(n):  # noise that loops seamlessly (periodic by construction through the FFT filters above)
    return rng.standard_normal(n)

def engine(ncyl, rpm, pattern, f1, f2, tau, noise, drive, cycles=None, whine=0.0, turbo=0.0):
    cyc = 120.0 / rpm                       # one four-stroke cycle = two turns
    if cycles is None: cycles = max(int(round(1.1 / cyc)), 6)
    n = int(round(cyc * cycles * SR))
    x = np.zeros(n)
    t = np.arange(int(0.12 * SR)) / SR
    for c in range(cycles):
        for k in range(ncyl):
            amp, shift = pattern[k % len(pattern)]
            t0 = (c + (k + shift) / ncyl) * cyc
            jit = 1.0 + 0.05 * rng.standard_normal()
            h = amp * jit * np.exp(-t / tau) * (np.sin(2 * np.pi * f1 * t) + 0.55 * np.sin(2 * np.pi * f2 * t + 0.7) + 0.25 * np.sin(2 * np.pi * f2 * 2.3 * t))
            i0 = int(t0 * SR)
            idx = (i0 + np.arange(len(h))) % n
            np.add.at(x, idx, h)
    fire = ncyl / cyc
    env = 0.6 + 0.4 * np.sin(2 * np.pi * fire * np.arange(n) / SR)
    x += noise * bandpass(loop_noise(n), 300, 4200) * env * np.abs(x).max()
    if whine > 0:
        tt = np.arange(n) / SR; wf = round(fire * 3.5 * cyc * cycles) / (cyc * cycles)
        x += whine * np.abs(x).max() * (np.sin(2 * np.pi * wf * tt) + 0.4 * np.sin(2 * np.pi * wf * 2 * tt))
    if turbo > 0:
        x += turbo * np.abs(x).max() * bandpass(loop_noise(n), 2500, 7000)
    x = np.tanh(x / np.abs(x).max() * drive)
    return lowpass(highpass(x, 45), 7000)

E = {
 # name: (cyl, pattern[(amp, timing shift)], f1, f2, tau, noise, drive, whine, turbo)
 'i4':    (4, [(1, 0), (0.92, 0), (1, 0), (0.9, 0)], 150, 520, 0.007, 0.10, 2.2, 0.0, 0.0),
 'flat4': (4, [(1, 0), (0.62, 0.22), (0.95, 0), (0.58, 0.22)], 120, 430, 0.010, 0.10, 2.4, 0.0, 0.0),
 'v6':    (6, [(1, 0), (0.85, 0.08), (0.95, 0), (0.8, 0.08), (1, 0), (0.86, 0.08)], 140, 560, 0.007, 0.09, 2.4, 0.0, 0.02),
 'flat6': (6, [(1, 0), (0.9, 0), (0.97, 0), (0.88, 0), (1, 0), (0.92, 0)], 175, 780, 0.0055, 0.11, 3.0, 0.02, 0.0),
 'v8':    (8, [(1, 0), (0.62, 0.3), (0.92, 0), (0.55, 0.3), (1, 0), (0.66, 0.3), (0.9, 0), (0.6, 0.3)], 95, 380, 0.011, 0.08, 2.8, 0.0, 0.0),
 'v12':   (12, [(1, 0), (0.93, 0)], 210, 940, 0.0042, 0.09, 2.6, 0.03, 0.0),
 'w16':   (16, [(1, 0), (0.8, 0.15), (0.95, 0), (0.75, 0.15)], 78, 330, 0.010, 0.07, 3.0, 0.0, 0.09),
}
for name, (cyl, pat, f1, f2, tau, nz, drv, wh, tb) in E.items():
    save('eng_%s_lo' % name, engine(cyl, 1500, pat, f1, f2, tau * 1.3, nz, drv * 0.8, whine=wh, turbo=tb * 0.5), 0.8)
    save('eng_%s_hi' % name, engine(cyl, 5000, pat, f1 * 1.15, f2 * 1.2, tau * 0.75, nz * 1.3, drv * 1.25, whine=wh * 1.5, turbo=tb), 0.85)

# electric motor: a clean rising whine with a little gear noise
n = SR * 2; tt = np.arange(n) / SR
for tag, base in (('lo', 220.0), ('hi', 880.0)):
    x = np.sin(2 * np.pi * base * tt) + 0.35 * np.sin(2 * np.pi * base * 2 * tt) + 0.2 * np.sin(2 * np.pi * base * 3.5 * tt)
    x = x * (0.85 + 0.15 * np.sin(2 * np.pi * 7 * tt)) + 0.25 * bandpass(loop_noise(n), 1500, 6000)
    save('eng_ev_%s' % tag, lowpass(x, 6000), 0.5)

n = SR * 2
sq = bandpass(loop_noise(n), 900, 2600)
tones = sum(np.sin(2 * np.pi * f * np.arange(n) / SR + rng.uniform(0, 6)) * a for f, a in ((1180, 1.0), (1575, 0.7), (2105, 0.4)))
save('squeal', (sq * 1.5 + tones * 0.5 * (0.6 + 0.4 * lowpass(loop_noise(n), 6) / 0.02).clip(0, 2)) * 1.0, 0.7)
save('wind', lowpass(highpass(loop_noise(n), 90), 900) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.5 * np.arange(n) / SR)), 0.6)
g = loop_noise(n) * (lowpass(np.abs(loop_noise(n)), 30) > 0.012)
save('gravel', bandpass(g, 500, 5000), 0.6)
save('offroad', lowpass(loop_noise(n), 220) * 2 + bandpass(loop_noise(n), 300, 1400) * 0.4, 0.6)
bz = lowpass(loop_noise(n), 3500) * 0.7 + np.sin(2 * np.pi * 62 * np.arange(n) / SR) * 0.5 + bandpass(loop_noise(n), 3000, 9000) * 0.35
save('boost', bz, 0.7)
save('rain', bandpass(loop_noise(n), 1800, 9000) * (0.8 + 0.2 * lowpass(loop_noise(n), 3) / 0.01).clip(0.5, 1.5), 0.45)
sea = lowpass(loop_noise(SR * 6), 700) * (0.45 + 0.55 * np.sin(2 * np.pi * np.arange(SR * 6) / (SR * 6)) ** 2)
save('sea', sea, 0.5)

def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(t / a, 1.0) * np.exp(-np.maximum(t - a, 0) / d)

n = int(SR * 0.06); save('click', highpass(rng.standard_normal(n), 1800) * env(n, 0.001, 0.008) + np.sin(2 * np.pi * 1400 * np.arange(n) / SR) * env(n, 0.001, 0.012), 0.5)
n = int(SR * 0.22); t = np.arange(n) / SR
save('pop', np.sin(2 * np.pi * (520 + 900 * t / 0.22) * t) * env(n, 0.004, 0.06) + 0.3 * highpass(rng.standard_normal(n), 3000) * env(n, 0.002, 0.03), 0.55)
n = int(SR * 0.5); t = np.arange(n) / SR
save('sparkle', highpass(rng.standard_normal(n), 4000) * env(n, 0.05, 0.14) * 0.7 + np.sin(2 * np.pi * 1320 * t) * env(n, 0.005, 0.12) * 0.5, 0.5)
n = int(SR * 0.35); t = np.arange(n) / SR
save('thud', np.sin(2 * np.pi * (95 - 80 * t) * t) * env(n, 0.003, 0.09) + lowpass(rng.standard_normal(n), 900) * env(n, 0.002, 0.05) * 0.8, 0.9)
n = int(SR * 0.16); save('shift', bandpass(rng.standard_normal(n), 700, 4500) * env(n, 0.004, 0.035), 0.5)
n = int(SR * 0.7); t = np.arange(n) / SR
save('whoosh', bandpass(rng.standard_normal(n), 500, 5000) * np.sin(np.pi * t / 0.7) ** 2, 0.6)
n = int(SR * 0.16); t = np.arange(n) / SR; save('beep', np.sin(2 * np.pi * 620 * t) * env(n, 0.005, 0.09), 0.5)
n = int(SR * 0.5); t = np.arange(n) / SR; save('beep_go', (np.sin(2 * np.pi * 930 * t) + 0.3 * np.sin(2 * np.pi * 1860 * t)) * env(n, 0.005, 0.25), 0.55)
n = int(SR * 0.6); t = np.arange(n) / SR
horn = (np.sign(np.sin(2 * np.pi * 415 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * 520 * t)) * 0.5)
save('horn', lowpass(horn, 3000) * np.minimum(t / 0.01, 1) * np.minimum((0.6 - t) / 0.05, 1), 0.5)
print('audio written to', OUT, len(os.listdir(OUT)), 'files')
