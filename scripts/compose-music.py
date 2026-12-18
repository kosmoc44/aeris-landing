# Written from scratch, no samples.
# Original calm ambient loop for the Aeris landing (CC0 1.0). Usage: python3 compose-music.py out.wav
import numpy as np, wave, sys
SR = 44100
BAR = 8.0
CHORDS = [  # MIDI notes, calm D-lydian-ish progression
    [50, 57, 62, 64, 66, 69],      # Dmaj9
    [47, 54, 59, 61, 62, 66],      # Bm(add9)
    [43, 55, 59, 62, 66, 69],      # Gmaj7(9)
    [45, 52, 57, 59, 61, 64],      # A(add9)/sus
    [50, 57, 62, 64, 66, 69],
    [52, 59, 62, 66, 67, 71],      # Em9
    [43, 55, 59, 61, 62, 66],      # Gmaj7#11
    [45, 52, 57, 61, 64, 66],      # A6/9
]
N = int(SR * BAR * len(CHORDS))
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
f = lambda m: 440.0 * 2 ** ((m - 69) / 12)

def add(buf, start, sig):
    idx = (np.arange(len(sig)) + start) % N
    np.add.at(buf, idx, sig)

def env(n, a, r, total):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a)
    rel_start = total - r
    e = np.where(t > rel_start, e * np.clip(1 - (t - rel_start) / r, 0, 1), e)
    return e ** 1.5

# pad
for ci, chord in enumerate(CHORDS):
    start = int(ci * BAR * SR)
    dur = BAR + 4.0
    n = int(dur * SR); t = np.arange(n) / SR
    e = env(n, 3.0, 4.5, dur)
    for k, m in enumerate(chord[1:]):
        for det, pan in ((-0.07, 0.3), (0.0, 0.5), (0.08, 0.7)):
            fr = f(m + det)
            s = np.zeros(n)
            for h in range(1, 7):
                s += np.sin(2 * np.pi * fr * h * t + rng.uniform(0, 6.28)) / h ** 1.8
            # slow shimmer
            s *= 0.75 + 0.25 * np.sin(2 * np.pi * rng.uniform(0.05, 0.12) * t + rng.uniform(0, 6.28))
            s *= e * 0.018
            add(L, start, s * (1 - pan)); add(R, start, s * pan)
    # sub bass
    fr = f(chord[0])
    s = (np.sin(2 * np.pi * fr * t) + 0.25 * np.sin(4 * np.pi * fr * t)) * e * 0.035
    add(L, start, s); add(R, start, s)

# soft bell notes
for ci, chord in enumerate(CHORDS):
    times = sorted(rng.choice(np.arange(0, BAR, 0.5), size=rng.integers(2, 4), replace=False))
    for tt in times:
        m = rng.choice(chord[2:]) + 12
        start = int((ci * BAR + tt) * SR)
        n = int(5.0 * SR); t = np.arange(n) / SR
        fr = f(m)
        s = (np.sin(2*np.pi*fr*t) + 0.3*np.sin(2*np.pi*fr*2.0*t)*np.exp(-t*3) + 0.12*np.sin(2*np.pi*fr*3.01*t)*np.exp(-t*5))
        s *= np.exp(-t * 0.9) * np.minimum(1, t / 0.008) * 0.05 * rng.uniform(0.6, 1.0)
        pan = rng.uniform(0.2, 0.8)
        add(L, start, s * (1 - pan)); add(R, start, s * pan)

# circular reverb (seamless loop)
def reverb(x, seed):
    r = np.random.default_rng(seed)
    n = int(3.2 * SR); t = np.arange(n) / SR
    ir = r.standard_normal(n) * np.exp(-t * 1.9)
    # darken IR with a moving average
    k = 24; ir = np.convolve(ir, np.ones(k) / k, mode="same")
    ir /= np.sqrt(np.sum(ir ** 2))
    irp = np.zeros(N); irp[:n] = ir
    return np.real(np.fft.ifft(np.fft.fft(x) * np.fft.fft(irp)))
wetL, wetR = reverb(L, 11), reverb(R, 12)
outL = 0.55 * L + 0.6 * wetL
outR = 0.55 * R + 0.6 * wetR
peak = max(np.abs(outL).max(), np.abs(outR).max())
g = 10 ** (-3 / 20) / peak
outL *= g; outR *= g
rms = np.sqrt(np.mean(outL ** 2))
print("loop seconds", N / SR, "rms dBFS", round(20 * np.log10(rms), 1))
pcm = (np.stack([outL, outR], 1) * 32767).astype("<i2")
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
