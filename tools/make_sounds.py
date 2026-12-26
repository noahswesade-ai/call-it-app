"""Builds the game's sound effects into assets/sounds/ (original work, no licensing).
Run:  ~/.local/reeltools/bin/python tools/make_sounds.py [samples-folder] [--voice] [--extras] [--bed] [--beds] [--effects]

The owner approved every effect on 26 Dec 2026 ("perfect"), and a rebuild does not reproduce
all of them exactly. So nothing is written unless asked for: --voice (UNDERDOG), --extras (menu
clicks, clock, tally), --bed (the chosen Underdog background), --beds (all of them, into the
samples folder), --effects (the approved effects; avoid).

v3 sound design (owner, 25 Dec 2026): subtle and physical, like small real objects in a room,
not electronic beeps. Air, wood, paper, bubbles, snare, claps and brass, all in the same soft
room echo. Only the UNDERDOG voice is meant to grab attention.

Voices (tools/voice-takes): Kokoro-82M, Apache-2.0, so commercial use is allowed. Never use
macOS "say" voices here: Apple only licenses them for personal use.
"""
import os, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'assets', 'sounds')
rng = np.random.default_rng(11)

def T(d): return np.arange(int(SR * d)) / SR
def noise(d): return rng.standard_normal(int(SR * d))
def filt(x, lo=None, hi=None, order=2):
    if lo and hi: s = butter(order, [lo, hi], 'band', fs=SR, output='sos')
    elif lo: s = butter(order, lo, 'high', fs=SR, output='sos')
    else: s = butter(order, hi, 'low', fs=SR, output='sos')
    return sosfilt(s, x)
def env(n, a, r):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a) / r)
def place(b, s, at, g=1.0):
    i = int(at * SR); e = min(len(b), i + len(s))
    if e > i: b[i:e] += s[:e - i] * g
def buf(d): return np.zeros(int(SR * d))
def modes(freqs, decays, gains, d):
    """A struck object: a few uneven resonances that die at different speeds."""
    t = T(d); return sum(g * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / r) for f, r, g in zip(freqs, decays, gains))
def room(x, wet=0.18, size=0.35, tail=0.4, dark=4500):
    """A small soft room: early echoes plus a short darkening tail."""
    n = int(SR * size * 3); t = np.arange(n) / SR
    ir = filt(rng.standard_normal(n), 180, dark) * np.exp(-t / (size / 2.2)); ir[:int(.008 * SR)] = 0
    ir /= np.sqrt((ir ** 2).sum()) + 1e-9
    y = np.concatenate([x, np.zeros(int(SR * tail))])
    return y + wet * fftconvolve(y, ir)[:len(y)]
EFFECTS = '--effects' in sys.argv
EXTRAS = '--extras' in sys.argv
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
def save(name, x, peak=0.5, folder=None):
    if not folder and name != 'underdog' and not EFFECTS: return
    f = min(len(x), int(SR * 0.03)); x = x.copy(); x[-f:] *= np.linspace(1, 0, f)
    x = filt(x, 35); x = x / (np.abs(x).max() + 1e-9) * peak
    sf.write(os.path.join(folder or OUT, name + '.wav'), x, SR, subtype='PCM_16')

# ---------- small objects ----------
def pop(f0, f1, d=0.055):
    t = T(d); f = f0 + (f1 - f0) * (t / d) ** .6
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), .003, d / 3.2) + .12 * filt(noise(d), 900, 4000) * env(len(t), .001, .004)
def wood(f=420, d=0.12, hard=.5):
    return modes([f, f * 2.71, f * 4.9], [.022, .012, .006], [1, .35, .18], d) + hard * .25 * filt(noise(d), 700, 5200) * env(int(SR * d), .0006, .004)
def breath(d, lo, hi, peak=.45):
    n = noise(d); s = np.linspace(0, 1, len(n)); a, b = filt(n, lo, hi), filt(n, lo * 1.9, hi * 1.9)
    shape = np.where(s < peak, s / peak, (1 - s) / (1 - peak)) ** 1.8
    return (a * (1 - shape) + b * shape) * shape
def clap():
    d = .05; f = rng.uniform(900, 1900); return filt(noise(d), f * .7, f * 1.7) * env(int(SR * d), .0012, rng.uniform(.006, .013))
def claps(d, per_s, fade_in=.15, fade_out=.7):
    b = buf(d); at = 0
    while at < d - .06:
        g = min(1, .25 + at / fade_in) * min(1, max(0, (d - at) / fade_out)) ** 1.3
        place(b, clap(), at, g * rng.uniform(.4, 1)); at += rng.exponential(1 / per_s)
    return b
def snare_hit(vel):
    d = .14; t = T(d)
    return vel * (.55 * modes([178, 286], [.045, .03], [1, .5], d) + .8 * filt(noise(d), 1100, 6500) * np.exp(-t / .035) * env(len(t), .001, .08))
def roll(d, level, rate=27):
    b = buf(d); at = 0; k = 0
    while at < d - .1:
        place(b, snare_hit((.82 if k % 2 else 1) * rng.uniform(.8, 1)), at, level(at / d)); at += 1 / rate * rng.uniform(.93, 1.07); k += 1
    return b

save('tick', wood(620, .06, .9), .34)
save('ding', room(modes([1180, 1180 * 2.76, 1180 * 5.4], [.35, .12, .05], [1, .25, .08], .9), .3), .3)
for i, (a, z) in enumerate([(330, 820), (380, 960), (290, 720)]): save(f'pop{i + 1}', room(pop(a, z), .12, .2, .1), .42)
save('whoosh', room(breath(.5, 350, 1500), .15), .3)
b = buf(.6); place(b, wood(260, .25, .5), 0); place(b, modes([98], [.07], [1], .3), 0, .8); place(b, wood(390, .2, .3), .085, .55)
save('land', room(b, .22), .45)
b = buf(.45); place(b, breath(.22, 900, 4200, .7), 0, 1); place(b, filt(noise(.05), 1200, 6000) * env(int(SR * .05), .0006, .008), .17, 1.1); place(b, wood(300, .1, .3), .172, .35)
save('reveal', room(b, .15), .34)                                       # a card turned over
b = buf(.5)
for at, g, f in ((0, 1, 1), (.055, .7, 1.12), (.12, .4, .94)): place(b, modes([3120 * f, 4710 * f, 6890 * f, 8230 * f], [.09, .06, .04, .03], [.6, .5, .3, .15], .35), at, g)
save('coin', room(b, .15), .22)                                         # small coins
b = buf(.7); place(b, breath(.5, 180, 620, .2), 0, 1); place(b, modes([92, 131], [.1, .06], [1, .4], .4), .02, .8)
save('lose', room(b, .2), .34)                                          # air going out of something
save('fanfare', room(claps(1.5, 38, .12, 1.0), .35, .5, .3), .3)        # a few friends clapping
save('drumroll', room(roll(1.25, lambda s: .3 + .7 * s ** 1.5), .2), .34)

# ---------- the winner's reveal: 5.2 s, in step with Podium.tsx (3rd .9 s, 2nd 2.0 s, winner 5.2 s) ----------
END = 5.2
def lvl(s):
    t = s * END
    return .16 + (.12 if t > .9 else 0) + (.12 if t > 2 else 0) + .6 * max(0, (t - 2.9) / (END - 2.9)) ** 1.6
b = buf(END + .05); place(b, roll(END, lvl, 28), 0)
for at in (.95, 2.05): place(b, modes([74, 121], [.16, .07], [1, .5], .6), at, .22)
long = room(b, .2, .35, .35); save('finalroll', long[:int(SR * (END + .3))], .42)

def brass(f, d, bright=1.0, att=.035):
    """One trumpet note: harmonics open up as the player blows, a small scoop and late vibrato."""
    t = T(d); n = len(t)
    vib = 1 + .0055 * np.sin(2 * np.pi * 5.4 * t + rng.uniform(0, 6)) * np.clip((t - .22) / .25, 0, 1)
    scoop = 1 - .022 * np.exp(-t / .018); wob = 1 + .0012 * filt(rng.standard_normal(n), None, 12)
    ph = 2 * np.pi * np.cumsum(f * vib * scoop * wob) / SR
    amp = np.minimum(1, t / att) * (.82 + .18 * np.exp(-t / .12)) * np.clip((d - t) / .07, 0, 1)
    out = np.zeros(n)
    for k in range(1, 19):
        if f * k > 15000: break
        form = np.exp(-((f * k - 1250) / 1500) ** 2) + .22 * np.exp(-f * k / 5000)
        out += form * amp ** (1 + k * .16 / bright) * np.sin(k * ph + rng.uniform(0, .5))
    return out + .02 * filt(rng.standard_normal(n), 1500, 6000) * amp
def section(notes, d, **k):
    x = np.zeros(int(SR * (d + .03)))
    for f in notes:
        for det, dl in ((1, 0), (1.0035, .011), (.997, .019)): place(x, brass(f * det, d, **k), dl, .5)
    return x
Bb4, D5, F5, Bb5, F4 = 466.16, 587.33, 698.46, 932.33, 349.23
b = buf(2.1)
for at, d in ((0, .13), (.15, .13), (.30, .13)): place(b, section([F4, Bb4], d, att=.014), at, .75)
place(b, section([Bb4, D5, F5, Bb5], 1.35, bright=1.25), .46, .8)
place(b, modes([66, 99], [.3, .12], [1, .4], 1), .46, 1.6)
trumpet = room(b, .42, .9, .7); place(trumpet, claps(1.9, 45, .3, 1.2), .6, .9); save('trumpet', trumpet, .55)
b = buf(2.4); place(b, section([Bb4, D5, F5, Bb5], 1.5, bright=1.3), .02, .7); place(b, modes([55, 82], [.45, .2], [1, .5], 1.5), 0, 2.4); place(b, claps(2.2, 60, .2, 1.4), .15, 1)
save('jackpot', room(b, .45, 1, .6), .55)
save('riser', room(breath(1.7, 200, 1300, .93), .2) , .34)

# ---------- voices ----------
def take(name):
    a, sr = sf.read(os.path.join(HERE, 'voice-takes', name + '.wav')); a = a if a.ndim == 1 else a.mean(1)
    k = np.nonzero(np.abs(a) > .012)[0]; return resample_poly(a[max(0, k[0] - 200):k[-1] + 900], 147, 80)  # 24 -> 44.1 kHz
def shift(x, r):
    """Tape-style: r > 1 is smaller and higher (a child), r < 1 bigger and deeper (a giant)."""
    return np.interp(np.arange(0, len(x) - 1, r), np.arange(len(x)), x)

b = buf(2.3)
kids = [n[:-4] for n in sorted(os.listdir(os.path.join(HERE, 'voice-takes'))) if n.startswith('yay_')]
for i in range(20):                                                     # a small group of children, not in unison
    x = shift(take(kids[i % len(kids)]), rng.uniform(1.34, 1.62)); x = x / np.abs(x).max()
    place(b, x, rng.uniform(0, .22), rng.uniform(.45, 1))
b = filt(b, 320, 9000); place(b, claps(2.0, 30, .3, 1.2), .25, 2.2)
yay = room(b, .4, .7, .35); n = len(yay); yay *= np.clip((n / SR - np.arange(n) / SR) / .8, 0, 1); save('yay', yay, .5)

def giant(name, r, octave=.18, wet=.16, size=.9, drive=1.4):
    x = shift(take(name), r); x = x / np.abs(x).max()
    lvl = np.sqrt(np.maximum(1e-6, filt(x ** 2, None, 12))); x = x / np.maximum(lvl, .12) ** .3    # even out loudness
    x = np.tanh(drive * x / np.abs(x).max()) / np.tanh(drive)
    x = x * np.linspace(.72, 1.15, len(x))                                                          # builds up to DOG
    y = x + octave * ring_down(x) + .3 * filt(x, 70, 200) + .35 * filt(x, 2200, 6500)               # chest, and crisp consonants
    b = np.concatenate([y, np.zeros(int(.35 * SR))])
    place(b, modes([46, 69], [.3, .12], [1, .4], 1.2), max(0, len(y) / SR - .75), .45)              # a low thump under DOG
    return room(b, wet, size, .7, 3800)
def ring_down(x):
    """A quiet octave below: flips every other cycle of the voice's own low band."""
    lo = filt(x, 60, 260); s = np.sign(lo); up = np.nonzero((s[1:] > 0) & (s[:-1] <= 0))[0]
    f = np.ones(len(x)); sg = 1; last = 0
    for u in up:
        if u - last > SR / 260: sg = -sg; last = u
        f[u:] = sg
    return filt(np.abs(lo) * f, 28, 130) * 1.6

# Owner, 26 Dec 2026: one connected word, "Underdog", in the deepest style (the old C).
VOICES = {
    'C1': ('ud_am_onyx_w4', dict(r=.82, octave=.12, wet=.12, size=.6, drive=1.2)),    # deep and clean, quick
    'C2': ('ud_am_onyx_w4', dict(r=.78, octave=.45, wet=.14, size=.7, drive=2.6)),    # lowest, with a growl
    'C3': ('ud_am_onyx_w6', dict(r=.82, octave=.3, wet=.26, size=1.6, drive=1.4)),    # slower, big echo
}
CHOSEN = 'C3'  # owner's pick, 26 Dec 2026
# ---------- 26 Dec 2026: menus, voting clock, score tally, Underdog background ----------
# Written by --extras; the approved effects above are left alone.
def extra(name, x, peak): save(name, x, peak, OUT)

def soft_click(f, d=.05): return modes([f, f * 2.3], [.012, .006], [1, .3], d) + .1 * filt(noise(d), 1500, 5000) * env(int(SR * d), .0006, .0025)
if EXTRAS:
    for i, f in enumerate((540, 610)): extra(f'click{i + 1}', room(soft_click(f), .1, .15, .06), .4)
    for n, fs in (('on', (430, 645)), ('off', (560, 400))):                 # a small switch: up for on, down for off
        b = buf(.16); place(b, soft_click(fs[0]), 0, .6); place(b, pop(fs[1], fs[1] * (1.25 if n == 'on' else .8), .05), .045, .8)
        extra(n, room(b, .1, .15, .06), .4)
    for n, f in (('clock1', 1050), ('clock2', 820)): extra(n, room(wood(f, .05, .5), .1, .15, .05), .35)
    # Tally: beads clicking over on a counter, climbing and getting quicker, with a small bright end.
    b = buf(1.25); n = 15
    for i in range(n):
        s = i / (n - 1); f = 520 * 2 ** (s * 1.0)
        place(b, modes([f, f * 2.76], [.03, .012], [1, .25], .12) + .12 * filt(noise(.12), 1500, 6000) * env(int(SR * .12), .0006, .003), .8 * s ** .85, .45 + .4 * s)
    place(b, modes([1046, 1568, 2093], [.16, .12, .07], [.7, .45, .2], .4), .84, .8)
    extra('tally', room(b, .16, .3, .1), .42)

# The Underdog reveal's background (4.2 s; the voice says "Underdog" over the first 1.6 s).
BED = 4.2
def boom(f=52, d=1.4, hit=.6):
    t = T(d); x = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.6 * np.exp(-t / .035))) / SR) * np.exp(-t / (d / 4))
    return np.tanh(1.7 * x) + hit * filt(noise(d), 90, 900) * np.exp(-t / .05)
def taiko(v=1): return v * (boom(74, .7, .9) + .5 * modes([148, 223, 317], [.12, .07, .04], [1, .6, .3], .7))
def strings(notes, d, lvl):
    """A tense string section: many slightly detuned bows, opening up as they get louder."""
    n = int(SR * d); t = T(d); x = np.zeros(n)
    for f in notes:
        for _ in range(5):
            k = f * (1 + rng.normal(0, .0035)); vib = 1 + .003 * np.sin(2 * np.pi * rng.uniform(4.6, 6.2) * t + rng.uniform(0, 6))
            ph = np.cumsum(k * vib) / SR + rng.uniform(); x += 2 * (ph % 1) - 1
    s = np.clip(lvl(t / d), 0, 1); lo, hi = filt(x, 110, 900), filt(x, 110, 3800)
    return (lo * (1 - s) + hi * s) * s / len(notes) / 2.2
def low_brass(f, d, grit=2.2):
    t = T(d); x = sum((2 * ((np.cumsum(np.full(len(t), f * m * c)) / SR + rng.uniform()) % 1) - 1) * g for m, g in ((1, 1), (2, .6), (1.5, .4)) for c in (.996, 1, 1.004))
    o = np.minimum(1, t / .05) * np.exp(-t / (d / 2.6)); y = filt(x, 40, 420) * (1 - o) + filt(x, 40, 1700) * o
    return np.tanh(grit * y * o / 2.5)
def crowd(d, lvl):
    n = int(SR * d); t = T(d); x = np.zeros(n)
    for f, w, g in ((480, 180, 1), (820, 260, .8), (1350, 420, .5), (2500, 900, .22)):
        m = 1 + .35 * filt(rng.standard_normal(n), None, 6) / .02 * .02; x += g * filt(rng.standard_normal(n), f - w, f + w) * m
    return x * lvl(t / d)
def duck(x, depth=.45):                                                     # steps back while the voice speaks
    t = np.arange(len(x)) / SR; g = 1 - depth * np.clip((t - .12) / .1, 0, 1) * np.clip((1.75 - t) / .35, 0, 1); return x * g
def bed_heart():                                                            # heartbeat under rising strings
    b = buf(BED); place(b, boom(48, 1.8), 0, 1.1)
    for i, at in enumerate((.75, 1.45, 2.05, 2.55, 2.97, 3.3)): place(b, boom(58, .45, .25), at, .6 + .06 * i); place(b, boom(50, .4, .15), at + .16, .42 + .05 * i)
    place(b, strings([110, 164.8, 220, 233.1, 329.6], 3.62, lambda s: .12 + .88 * s ** 1.7), .1, 1.1)
    place(b, boom(44, .9, .9), 3.68, 1.3); return room(b, .3, .8, 0)
def bed_drums():                                                            # war drums, faster and faster
    b = buf(BED); hits = [0, .5, .75, 1.0, 1.5, 1.75, 2.0, 2.25, 2.5, 2.62, 2.75, 2.87, 3.0, 3.12, 3.25, 3.37, 3.45, 3.52]
    for i, at in enumerate(hits): place(b, taiko(rng.uniform(.85, 1)), at, 1.15 if i in (0, 4, 8, 12) else .5 + .3 * at / 3.5)
    place(b, low_brass(55, 1.5), 0, .4); place(b, breath(1.3, 200, 1600, .95), 2.35, .5)
    place(b, taiko(1.2), 3.66, 1.35); place(b, boom(42, .8), 3.66, .8); return room(b, .32, 1.0, 0)
def bed_trailer():                                                          # film trailer: huge low brass
    b = buf(BED); place(b, low_brass(41.2, 1.9), 0, 1); place(b, boom(40, 1.6), 0, 1); place(b, low_brass(49, 1.5), 1.75, .95); place(b, boom(44, 1.2), 1.75, .8)
    place(b, strings([196, 233.1, 293.7, 392], 1.8, lambda s: s ** 1.6), 1.9, .8); place(b, breath(1.5, 250, 2400, .96), 2.2, .5)
    place(b, low_brass(55, .8, 3), 3.64, 1.1); place(b, boom(42, .8, 1), 3.64, 1.2); return room(b, .38, 1.3, 0)
def bed_stadium():                                                          # stomp, stomp, clap, and a roaring crowd
    b = buf(BED)
    for bar in range(5):
        a = bar * .78
        for q in (0, .195): place(b, boom(62, .5, .7), a + q, .95)
        for _ in range(9): place(b, clap(), a + .39 + rng.normal(0, .008), 1.5 + bar * .25)
    c = crowd(BED, lambda s: .16 + .84 * np.clip((s - .3) / .6, 0, 1) ** 1.5); place(b, c / np.abs(c).max(), 0, .75)
    return room(b, .3, 1.2, 0)
BEDS = {'1': bed_heart, '2': bed_drums, '3': bed_trailer, '4': bed_stadium}
BED_CHOSEN = '1'
def bed(k):
    x = duck(BEDS[k]())[:int(SR * BED)]; x = np.tanh(1.5 * x / np.abs(x).max()); t = np.arange(len(x)) / SR
    return x * np.clip((BED - t) / .35, 0, 1)

if ARGS and '--beds' not in sys.argv:
    for k, (n, o) in VOICES.items(): save(f'voice-{k}', giant(n, **o), .8, ARGS[0])
if '--voice' in sys.argv: save('underdog', giant(VOICES[CHOSEN][0], **VOICES[CHOSEN][1]), .8)
if '--bed' in sys.argv: extra('dogbed', bed(BED_CHOSEN), .75)
if '--beds' in sys.argv:
    for k in BEDS: save(f'bed-{k}', bed(k), .75, ARGS[0])
print('ok')
