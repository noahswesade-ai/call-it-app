"""Composes the menu background music (original work, every sound made in code, no licensing).
Run:  ~/.local/reeltools/bin/python tools/make_music.py <output folder> [1 2 3 4 5 4A 4B 4C 4D]

Brief (owner, 27 Dec 2026): light, fun, whimsical and very much BACKGROUND. So: soft attacks,
no loud melody peaks, nothing harsh, a lot of air. Each tune ends on a rest, so a tiny gap
when the phone loops it can't be heard.
"""
import os, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
SR = 44100
rng = np.random.default_rng(7)

def T(d): return np.arange(int(SR * d)) / SR
def filt(x, lo=None, hi=None, order=2):
    f, k = ([lo, hi], 'band') if lo and hi else (lo, 'high') if lo else (hi, 'low')
    return sosfilt(butter(order, f, k, fs=SR, output='sos'), x)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
N = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def n(s):
    """'C4', 'F#3', 'Bb5' to a midi number."""
    v = N[s[0]] + s.count('#') - s[1:].count('b'); return v + 12 * (int(s[-1]) + 1)
def soft_end(x, d=.02):
    k = min(len(x), int(SR * d)); x[-k:] *= np.linspace(1, 0, k); return x

# ---------- instruments: (midi, seconds held, how hard 0-1) -> mono ----------
def marimba(m, d, v):
    f = hz(m); r = .42 * (220 / f) ** .45; t = T(r * 5)
    x = np.sin(2*np.pi*f*t)*np.exp(-t/r) + .22*v*np.sin(2*np.pi*f*3.93*t)*np.exp(-t/(r*.18)) + .05*v*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/(r*.06))
    k = filt(rng.standard_normal(len(t)), 250, 1500)*np.exp(-t/.006)*.12
    return soft_end((x + k) * np.minimum(1, t/.0025) * v)
def musicbox(m, d, v):
    f = hz(m); t = T(2.6); x = 0
    for k, r, g in ((1, 1.0, 1), (2.0, .5, .16), (3.01, .3, .1), (5.4, .12, .07), (8.9, .05, .03)): x = x + g*np.sin(2*np.pi*f*k*t + k)*np.exp(-t/(r*(700/f)**.35))
    return soft_end(x * np.minimum(1, t/.0015) * v, .2)
def kalimba(m, d, v):
    f = hz(m); t = T(1.8); r = .55*(350/f)**.4
    x = np.sin(2*np.pi*f*t)*np.exp(-t/r) + .1*np.sin(2*np.pi*f*2*t)*np.exp(-t/(r*.6)) + .13*v*np.sin(2*np.pi*f*5.9*t)*np.exp(-t/.05)
    k = filt(rng.standard_normal(len(t)), 300, 1200)*np.exp(-t/.009)*.16
    return soft_end((x + k) * np.minimum(1, t/.002) * v, .2)
def vibes(m, d, v):
    f = hz(m); L = d + 1.0; t = T(L); trem = 1 + .16*np.sin(2*np.pi*4.6*t)
    x = np.sin(2*np.pi*f*t)*np.exp(-t/1.5) + .14*v*np.sin(2*np.pi*f*4*t)*np.exp(-t/.35) + .03*np.sin(2*np.pi*f*10*t)*np.exp(-t/.04)
    rel = np.where(t < d, 1, np.exp(-(t-d)/.22)); return soft_end(x*trem*rel*np.minimum(1, t/.004)*v)
def pluck(m, d, v, bright=.5, ring=.996, body=((110, .5), (230, .5)), mute=None):
    """Karplus-Strong string, with a little wooden body."""
    f = hz(m); L = min(2.2, d + .5); size = int(SR * L); P = SR / f - .5; p = int(P); fr = P - p
    ex = rng.standard_normal(p); ex = lfilter([1 - (1-bright)*.85], [1, -(1-bright)*.85], ex); pos = max(1, int(p*.18)); ex = ex - np.roll(ex, pos)
    x = np.zeros(size); x[:p] = ex/(np.abs(ex).max()+1e-9)
    a = np.zeros(p + 3); a[0] = 1; g = ring; a[p] -= g*.5*(1-fr); a[p+1] -= g*(.5*fr + .5*(1-fr)); a[p+2] -= g*.5*fr
    y = lfilter([1], a, x); t = np.arange(size)/SR
    y = filt(y, 60); b = sum(g2*filt(y, fb*.8, fb*1.25) for fb, g2 in body); y = y + b
    y *= np.exp(-t/mute) if mute else np.where(t < d, 1, np.exp(-(t-d)/.07))
    y *= np.minimum(1, t/.0015); return soft_end(y/(np.abs(y).max()+1e-9)*v)
def uke(m, d, v): return filt(pluck(m, d, v, .42, .993, ((260, .7), (420, .5))), 150, 5200)
def pizz(m, d, v): return filt(pluck(m, d, v, .25, .985, ((200, .6), (400, .4)), mute=.16), 80, 3000)
def bass(m, d, v):
    f = hz(m); L = min(d, 1.4) + .15; t = T(L)
    x = np.sin(2*np.pi*f*t) + .38*np.sin(4*np.pi*f*t)*np.exp(-t/.25) + .14*np.sin(6*np.pi*f*t)*np.exp(-t/.12)
    th = filt(rng.standard_normal(len(t)), 80, 600)*np.exp(-t/.012)*.2
    return soft_end((x*np.exp(-t/.55) + th)*np.minimum(1, t/.006)*np.where(t < d, 1, np.exp(-(t-d)/.05))*v)
def whistle(m, d, v):
    f = hz(m); t = T(d + .12); vib = 1 + .0065*np.sin(2*np.pi*5.3*t)*np.clip((t-.18)/.25, 0, 1); bend = 1 - .035*np.exp(-t/.022)
    ph = 2*np.pi*np.cumsum(f*vib*bend)/SR; e = np.minimum(1, t/.045)*np.where(t < d, 1, np.exp(-(t-d)/.035))
    air = filt(rng.standard_normal(len(t)), f*.85, min(15000, f*1.2))*.16
    return soft_end((np.sin(ph) + .05*np.sin(2*ph) + air)*e*v)
def pad(m, d, v):
    f = hz(m); t = T(d + .8); x = 0
    for dt in (-.0025, 0, .0028): x = x + np.sin(2*np.pi*f*(1+dt)*t + dt*900) + .22*np.sin(4*np.pi*f*(1+dt)*t) + .07*np.sin(6*np.pi*f*(1+dt)*t)
    e = np.minimum(1, t/.5)*np.where(t < d, 1, np.maximum(0, 1-(t-d)/.8)); return x/3*e*v
def clarinet(m, d, v):
    f = hz(m); t = T(d + .1); vib = 1 + .003*np.sin(2*np.pi*4.8*t)*np.clip((t-.2)/.3, 0, 1); ph = 2*np.pi*np.cumsum(f*vib)/SR
    x = np.sin(ph) + .32*np.sin(3*ph) + .12*np.sin(5*ph) + .05*np.sin(2*ph) + .04*np.sin(7*ph)
    e = np.minimum(1, t/.035)*np.where(t < d, 1, np.exp(-(t-d)/.03)); return soft_end(filt(x, 100, 2400)*e*v)
# little percussion
def snap(v):
    t = T(.12); return (filt(rng.standard_normal(len(t)), 1300, 3200)*np.exp(-t/.011) + .5*filt(rng.standard_normal(len(t)), 1700, 2300)*np.exp(-t/.03))*v
def shaker(v, d=.055):
    t = T(d); return filt(rng.standard_normal(len(t)), 5200, 11000)*np.sin(np.pi*t/d)**1.5*v
def brush(v, d=.17):
    t = T(d); return filt(rng.standard_normal(len(t)), 1500, 7500)*np.minimum(1, t/.02)*np.exp(-t/.05)*v
def wood(f, v):
    t = T(.12); return (np.sin(2*np.pi*f*t)*np.exp(-t/.02) + .3*np.sin(2*np.pi*f*2.7*t)*np.exp(-t/.009))*np.minimum(1, t/.001)*v
def thump(v):
    t = T(.22); return np.sin(2*np.pi*(62*t + 1.4*(1-np.exp(-t/.018))))*np.exp(-t/.07)*np.minimum(1, t/.003)*v
def triangle(v):
    t = T(1.1); return sum(g*np.sin(2*np.pi*f*t)*np.exp(-t/r) for f, g, r in ((4180, 1, .3), (6720, .5, .2), (9100, .3, .12)))*np.minimum(1, t/.002)*v

class Song:
    def __init__(s, bpm, beats, swing=0., tail=2.2):
        s.b = 60/bpm; s.beats = beats; s.sw = swing; s.L = np.zeros(int(SR*(beats*s.b + tail + 3))); s.R = s.L.copy(); s.wet = s.L.copy(); s.end = beats*s.b + tail
    def at(s, beat):
        w = int(np.floor(beat)); f = beat - w
        if s.sw and f: f = f/.5*(.5+s.sw) if f <= .5 else .5+s.sw + (f-.5)/.5*(.5-s.sw)
        return (w + f)*s.b
    def add(s, x, beat, g=1., p=0., wet=.25, loose=.006):
        i = max(0, int((s.at(beat) + rng.normal(0, loose))*SR)); j = min(len(s.L), i+len(x)); x = x[:j-i]*g
        a = (p+1)*np.pi/4; s.L[i:j] += x*np.cos(a)*1.41; s.R[i:j] += x*np.sin(a)*1.41; s.wet[i:j] += x*wet
    def play(s, inst, notes, start, g=1., p=0., wet=.25, tr=0, hold=.95):
        """notes: 'C5:1 E5:.5 -:.5' = name:beats, '-' rests, '!' accents, '+' joins a chord."""
        b = start
        for w in notes.split():
            nm, d = w.split(':'); d = float(d); hard = '!' in nm; nm = nm.replace('!', '')
            if nm != '-':
                for q in nm.split('+'): s.add(inst(n(q)+tr, d*s.b*hold, min(1, (.92 if hard else .74)+rng.uniform(-.07, .07))), b, g, p, wet)
            b += d
        return b
    def save(s, path, size=.55, dark=4200, level=-23.):
        m = int(SR*size*3.2); t = np.arange(m)/SR; out = []
        for d in (s.L, s.R):
            ir = filt(rng.standard_normal(m), 220, dark)*np.exp(-t/(size/2)); ir[:int(.012*SR)] = 0; ir /= np.sqrt((ir**2).sum())
            out.append(d + fftconvolve(s.wet, ir)[:len(d)]*.9)
        # Phone speakers: less of the low bass they can't play, a little more air on top.
        x = np.stack(out, 1)[:int(s.end*SR)]; x = np.stack([filt(c - getattr(s, 'lift', .45)*filt(c, None, 130, 1) + .5*filt(c, 1600, None, 1), 45, 11000) for c in x.T], 1)
        f = int(SR*.8); x[-f:] *= np.linspace(1, 0, f)[:, None]**1.5
        rms = np.sqrt((x**2).mean()); x *= 10**(level/20)/rms
        x = np.tanh(x*1.0/.6)*.6  # rounds off the odd peak
        sf.write(path, x, SR, subtype='PCM_16')
        e = np.sqrt([(x[i:i+SR]**2).mean() for i in range(0, len(x)-SR, SR//2)]); print(f'{os.path.basename(path)}: {len(x)/SR:.1f}s peak {np.abs(x).max():.2f} loudest/typical second {20*np.log10(e.max()/np.median(e)):.1f} dB')

def tiptoe():
    """1 Tiptoe: pizzicato strings sneaking about, marimba answering, a clarinet that thinks it's clever."""
    s = Song(108, 96, .06)
    A = [('C3', 'E4+G4'), ('A2', 'E4+A4'), ('D3', 'F4+A4'), ('G2', 'F4+B4')]; A2 = [('C3', 'E4+G4'), ('E3', 'G#4+D5'), ('F3', 'F4+A4'), ('G2', 'F4+B4')]; B = [('F3', 'A4+C5'), ('F#3', 'A4+C5'), ('C3', 'G4+C5'), ('A2', 'G4+C#5')]; B2 = [('D3', 'F4+C5'), ('G2', 'F4+B4'), ('C3', 'E4+G4'), ('G2', 'F4+B4')]
    form = [A, A2, A, A2, B, B2]
    fifth = {'C3': 'G2', 'A2': 'E3', 'D3': 'A2', 'G2': 'D3', 'E3': 'B2', 'F3': 'C3', 'F#3': 'C3'}
    for k, sec in enumerate(form):
        for i, (r, ch) in enumerate(sec):
            b = k*16 + i*4
            s.play(pizz, f'{r}:1 {ch}:1 {fifth[r]}:1 {ch}:1', b, .5, -.25, .3)
            s.play(bass, f'{r}:1.2 -:.8 {fifth[r]}:1 -:1', b, .2, 0, .08)
            for q in (1, 3): s.add(wood(880, .05), b+q, 1, .35)
            for q in range(4): s.add(shaker(.022), b+q+.5, 1, -.4)
    M1 = 'G5:.5 -:.5 E5:.5 -:.5 C5:.5 D5:.5 E5:1 -:.5 A5:.5 -:.5 E5:.5 C5:1 -:1 F5:.5 -:.5 D5:.5 -:.5 A4:.5 B4:.5 C5:1 -:.5 B4:.5 D5:.5 F5:.5 E5:.5 D5:.5 -:1'
    M2 = 'G5:.5 -:.5 E5:.5 -:.5 C5:.5 D5:.5 E5:1 -:.5 G#5:.5 -:.5 B5:.5 E5:1 -:1 A5:.5 -:.5 F5:.5 -:.5 C5:.5 D5:.5 F5:1 E5:.5 D5:.5 B4:.5 D5:.5 C5:1 -:1'
    s.play(marimba, M1, 0, .34, .2, .35); s.play(marimba, M2, 16, .34, .2, .35)
    s.play(marimba, M1, 32, .26, .2, .35); s.play(musicbox, M1, 32, .07, -.2, .6, 12); s.play(marimba, M2, 48, .3, .2, .35); s.play(clarinet, '-:4 E4:1.5 D4:.5 B3:1 -:1 A3:1.5 C4:.5 F4:1 -:1 E4:.5 D4:.5 C4:1 -:2', 48, .09, -.15, .4)
    s.play(clarinet, 'A4:1.5 C5:.5 F4:1 -:1 A4:1.5 C5:.5 F#4:1 -:1 G4:1 E4:.5 G4:.5 C5:1.5 -:.5 A4:.5 G4:.5 E4:1 C#4:1 -:1', 64, .13, -.1, .45); s.play(marimba, '-:3 C6:.5 A5:.5 -:3 C6:.5 A5:.5 -:3 E6:.5 C6:.5 -:4', 64, .16, .35, .5)
    s.play(clarinet, 'F4:1.5 A4:.5 D4:1 -:1 B3:.5 D4:.5 F4:.5 G4:.5 A4:1 B4:1', 80, .12, -.1, .45); s.play(marimba, 'C5:.5 E5:.5 G5:.5 E5:.5 C5:1 -:1 G5:.5 -:.5 B4:.5 -:.5 C5:1 -:1', 88, .32, .2, .35)
    s.add(triangle(.018), 32, 1, .4); s.add(triangle(.018), 64, 1, .4); return s
def porch():
    """2 Sunny porch: ukulele strums, a lazy whistle, finger snaps."""
    s = Song(100, 96, .13)
    U = {'G': 'G4 D4 G4 B4', 'Em': 'G4 E4 G4 B4', 'C': 'G4 C4 E4 C5', 'D': 'A4 D4 F#4 A4', 'Am': 'A4 C4 E4 A4', 'B7': 'A4 D#4 F#4 B4', 'Cm': 'G4 C4 Eb4 C5'}
    R = dict(G='G2', Em='E2', C='C3', D='D3', Am='A2', B7='B2', Cm='C3'); F = dict(G='D3', Em='B2', C='G2', D='A2', Am='E3', B7='F#2', Cm='G2')
    A = 'G B7 Em C G Em Am D'.split(); A2 = 'G B7 Em C G D C G'.split(); B = 'C Cm G Em C Cm Am D'.split()
    seq = A + A2 + B
    for i, c in enumerate(seq):
        b = i*4
        for q, v, up in ((0, .9, 0), (1, .55, 0), (1.5, .5, 1), (2.5, .55, 1), (3, .7, 0), (3.5, .45, 1)):
            st = [n(x) for x in U[c].split()]; st = st[::-1] if up else st
            for j, m in enumerate(st): s.add(uke(m, s.b*(.8 if q in (0, 1.5) else .4), v), b+q+j*.022, .17, -.3+.06*j, .2, .003)
        s.play(bass, f'{R[c]}:1.5 -:.5 {F[c]}:1 -:1', b, .3, 0, .06)
        for q in (1, 3): s.add(snap(.1), b+q, 1, .3, .35)
        for q in range(8): s.add(shaker(.02 if q % 2 else .012), b+q/2, 1, -.35)
    W1 = 'D5:1.5 B4:.5 D5:1 -:1 F#5:1 D#5:.5 F#5:.5 B4:1 -:1 G5:1.5 E5:.5 B4:1 -:1 E5:.5 D5:.5 C5:1 -:2 D5:1.5 B4:.5 G4:1 B4:1 E5:1.5 -:2.5 C5:.5 D5:.5 E5:1 C5:1 -:1 D5:2 -:2'
    W2 = 'D5:1.5 B4:.5 D5:1 -:1 F#5:1 D#5:.5 F#5:.5 B4:1 -:1 G5:1.5 E5:.5 B4:1 -:1 E5:.5 D5:.5 C5:1 -:2 D5:1 G5:1 D5:1 B4:1 A4:.5 B4:.5 D5:1 -:2 E5:.5 D5:.5 B4:.5 A4:.5 G4:1 -:1 G4:2 -:2'
    s.play(whistle, W1, 0, .1, .12, .5); s.play(kalimba, W2, 32, .22, .25, .35); s.play(whistle, '-:28 G5:1.5 -:2.5', 32, .07, .1, .5)
    s.play(whistle, 'E5:2 G5:1 E5:1 Eb5:2 -:2 D5:1 B4:1 G4:1 B4:1 D5:2 -:2 E5:2 G5:1 E5:1 Eb5:1.5 -:2.5', 64, .09, .12, .5); s.play(kalimba, '-:2 C5:.5 E5:.5 G5:1 -:2 C5:.5 Eb5:.5 G5:1 -:4 -:2 B5:.5 G5:.5 E5:1 -:8 C5:.5 B4:.5 A4:.5 C5:.5 E5:1 -:1 D5:.5 F#5:.5 A5:1 -:2', 64, .2, .3, .4); s.play(uke, 'G3+D4+G4+B4:2', 96, .25, -.2, .3); return s
def toybox():
    """3 Toy box waltz: a music box and soft strings, turning slowly."""
    s = Song(126, 120, 0, 2.6)
    C = dict(F=('F3', 'A3+C4'), Dm=('D3', 'A3+F4'), Gm=('G2', 'Bb3+D4'), C7=('C3', 'Bb3+E4'), Am=('A2', 'C4+E4'), Bb=('Bb2', 'Bb3+D4'), Bbm=('Bb2', 'Bb3+Db4'), D7=('D3', 'C4+F#4'), F2=('F2', 'A3+C4'))
    A = 'F Dm Gm C7 F Am Bb C7'.split(); A2 = 'F Dm Gm C7 Am D7 C7 F'.split(); B = 'Bb Bbm F D7 Gm C7 F C7'.split()
    for i, c in enumerate(A + A2 + B + A + A2):
        b = i*3; r, ch = C[c]; quiet = .85 if i >= 24 else 1
        s.play(pizz, f'{r}:1 {ch}:1 {ch}:1', b, .36*quiet, -.25, .4); s.play(bass, f'{r}:2', b, .16, 0, .1)
        for q in ch.split('+'): s.add(pad(n(q)+12, 2.7*s.b, .5), b, .03, .3*(1 if '4' in q else -1), .6)
    M1 = 'C5:1 F5:1 A5:1 F5:2 -:1 D5:1 G5:1 Bb5:1 G5:2 -:1 A5:1 F5:1 C5:1 E5:2 A5:1 G5:.5 F5:.5 D5:1 F5:1 E5:2 -:1'
    M2 = 'C5:1 F5:1 A5:1 F5:2 -:1 D5:1 G5:1 Bb5:1 G5:2 E5:1 A5:1 G5:1 E5:1 F#5:2 A5:1 G5:1 E5:1 C5:1 F5:2 -:1'
    M3 = 'D5:2 F5:1 Db5:2 F5:1 C5:1.5 D5:.5 F5:1 F#5:2 -:1 Bb5:2 A5:1 G5:1 E5:1 Bb4:1 A4:1 C5:1 F5:1 E5:2 -:1'
    s.play(musicbox, M1, 0, .2, .12, .5, 12); s.play(musicbox, M2, 24, .2, .12, .5, 12)
    s.play(clarinet, M3, 48, .085, -.12, .5); s.play(musicbox, '-:2 F5:.5 Bb5:.5 -:2 F5:.5 Bb5:.5 -:2 C5:.5 F5:.5 -:3 -:2 D5:.5 G5:.5 -:3 -:3 C5:.5 E5:.5 G5:.5 Bb5:.5 -:1', 48, .13, .3, .6, 12)
    s.play(marimba, M1, 72, .22, .12, .4); s.play(musicbox, '-:2 C6:1 -:3 -:2 D6:1 -:3 -:2 C6:1 -:3 -:2 F6:1 -:3', 72, .08, .35, .7, 12); s.play(musicbox, M2, 96, .19, .12, .5, 12)
    for b in (0, 48, 72): s.add(triangle(.016), b, 1, .4)
    return s
def lounge():
    """4 Lounge pup: vibraphone, walking bass and brushes. A tiny jazz bar for animals."""
    s = Song(104, 96, .16)
    V = dict(Bb='A3+D4+F4', Gm='A3+Bb3+F4', Cm='Bb3+Eb4+G4', F7='A3+Eb4+G4', Dm='A3+C4+F4', G7='B3+F4+A4', Eb='Bb3+D4+G4', Ebm='Bb3+C4+Gb4')
    W = dict(Bb='Bb2 D3 F3 E3', Gm='G2 Bb2 D3 Db3', Cm='C3 Eb3 G3 Gb3', F7='F3 Eb3 C3 A2', Dm='D3 F3 A3 Ab3', G7='G2 B2 D3 Db3', Eb='Eb3 G2 Bb2 D3', Ebm='Eb3 Gb2 Bb2 A2')
    A = 'Bb Gm Cm F7 Dm G7 Cm F7'.split(); A2 = 'Bb Gm Cm F7 Dm G7 Cm Bb'.split(); B = 'Eb Ebm Dm G7 Eb Ebm Cm F7'.split()
    for i, c in enumerate(A + B + A2):
        b = i*4; s.play(bass, ' '.join(w+':1' for w in W[c].split()), b, .3, 0, .08, hold=.8)
        s.play(vibes, f'-:1.5 {V[c]}:.5 -:1.5 {V[c]}:.5' if i % 2 else f'{V[c]}:1.5 -:2.5', b, .085, -.3, .35)
        for q in range(4): s.add(brush(.05 if q % 2 else .028), b+q, 1, .25, .2)
        for q in (1, 3): s.add(brush(.02, .07), b+q+.5, 1, .25, .2)
        for q in (1, 3): s.add(snap(.055), b+q, 1, -.3, .3)
    s.play(vibes, '-:.5 F5:.5 D5:.5 F5:.5 A5:1 -:1 G5:.5 F5:.5 D5:1 -:2 -:.5 Eb5:.5 G5:.5 Bb5:.5 A5:.5 G5:.5 Eb5:1 C5:1.5 -:2.5 -:.5 F5:.5 D5:.5 F5:.5 C6:1 -:1 B5:.5 A5:.5 F5:1 -:2 Eb5:.5 F5:.5 G5:.5 Bb5:.5 -:2 A5:1 F5:1 -:2', 0, .16, .15, .4)
    s.play(clarinet, 'G4:2 Bb4:1 D5:1 C5:1.5 Bb4:.5 Gb4:1 -:1 F4:1.5 A4:.5 C5:1 A4:1 B4:2 -:2 D5:1.5 Bb4:.5 G4:1 -:1 Gb4:1.5 Bb4:.5 C5:1 -:1 Bb4:.5 G4:.5 Eb4:1 G4:1 -:1 A4:1.5 -:2.5', 32, .1, .12, .45)
    s.play(vibes, '-:.5 F5:.5 D5:.5 F5:.5 A5:1 -:1 G5:.5 F5:.5 D5:1 -:2 -:.5 Eb5:.5 G5:.5 Bb5:.5 A5:.5 G5:.5 Eb5:1 C5:1.5 -:2.5 -:.5 F5:.5 A5:.5 C6:.5 A5:1 -:1 F5:.5 G5:.5 B4:1 -:2 Eb5:.5 D5:.5 C5:.5 Eb5:.5 D5:.5 C5:.5 A4:1 Bb4:2 -:2', 64, .16, .15, .4); return s
def puddles():
    """5 Puddle jump: kalimba and soft marimba over a light island sway. The quietest of the five."""
    s = Song(96, 96, 0)
    C = dict(D=('D3', 'D4 A4 F#4 A4'), Bm=('B2', 'D4 B4 F#4 B4'), G=('G2', 'D4 B4 G4 B4'), A=('A2', 'E4 A4 C#5 A4'), Em=('E3', 'E4 B4 G4 B4'), Fm=('F#2', 'C#4 A4 F#4 A4'), Gm=('G2', 'D4 Bb4 G4 Bb4'))
    A = 'D Bm G A D Fm G A'.split(); A2 = 'D Bm G A Em A G D'.split(); B = 'G Gm D Bm Em G A A'.split()
    for i, c in enumerate(A + A2 + B):
        b = i*4; r, a = C[c]; a = a.split()
        s.play(marimba, f'{a[0]}:.5 {a[1]}:.5 {a[2]}:.5 {a[3]}:.5 -:.5 {a[1]}:.5 {a[2]}:.5 {a[3]}:.5', b, .15, -.3, .3)
        s.play(bass, f'{r}:1.5 {r}:.5 -:1 {r}:.5 -:.5', b, .27, 0, .06)
        for q in a[1:3]: s.add(pad(n(q), 3.7*s.b, .5), b, .045, .25, .6)
        for q in range(8): s.add(shaker(.022 if q in (3, 6) else .011), b+q/2, 1, .35)
        for q in (1.5, 3): s.add(wood(620, .04), b+q, 1, -.4, .4)
        s.add(thump(.12), b, 1, 0, .05)
    K1 = 'F#5:.5 A5:.5 -:.5 F#5:.5 E5:.5 D5:.5 -:1 B4:.5 D5:.5 F#5:1 -:2 G5:.5 F#5:.5 -:.5 D5:.5 B4:1 -:1 C#5:.5 E5:.5 A5:1 -:2 F#5:.5 A5:.5 -:.5 D6:.5 C#6:.5 A5:.5 -:1 A5:.5 F#5:.5 C#5:1 -:2 B4:.5 D5:.5 G5:.5 F#5:.5 -:.5 D5:.5 -:1 E5:1.5 -:2.5'
    K2 = 'F#5:.5 A5:.5 -:.5 F#5:.5 E5:.5 D5:.5 -:1 B4:.5 D5:.5 F#5:1 -:2 G5:.5 F#5:.5 -:.5 D5:.5 B4:1 -:1 C#5:.5 E5:.5 A5:1 -:2 G5:.5 B5:.5 -:.5 G5:.5 E5:1 -:1 C#5:.5 E5:.5 G5:.5 E5:.5 -:2 B4:.5 D5:.5 G5:.5 E5:.5 -:2 D5:2 -:2'
    s.play(kalimba, K1, 0, .28, .18, .4); s.play(kalimba, K2, 32, .28, .18, .4); s.play(musicbox, '-:6 D6:.5 F#6:.5 -:1 -:6 E6:.5 A6:.5 -:1 -:6 F#6:.5 C#6:.5', 32, .04, -.3, .8)
    s.play(kalimba, 'B5:1 G5:.5 D5:.5 -:2 Bb5:1 G5:.5 D5:.5 -:2 A5:1 F#5:.5 D5:.5 -:2 F#5:.5 E5:.5 D5:.5 B4:.5 -:2 E5:.5 G5:.5 B5:1 -:2 D5:.5 G5:.5 B5:1 -:2 C#5:.5 E5:.5 A5:.5 C#6:.5 -:2 A5:1.5 -:2.5', 64, .26, .18, .45); s.play(kalimba, 'D4+A4+F#5:2', 96, .24, .1, .4); return s

# ---------- Lounge Pup, four ways (owner, 27 Dec 2026: more upbeat, more bass, really different) ----------
# Phone speakers play almost nothing under 200 Hz, so this bass carries its tune in the overtones.
def bigbass(m, d, v, funk=False):
    f = hz(m); L = min(d, 1.3) + .12; t = T(L); r = .3 if funk else .5
    x = sum(g*np.sin(2*np.pi*f*k*t + k*.3)*np.exp(-t/(r*q)) for k, g, q in ((1, .8, 1.2), (2, .75, 1), (3, .5, .8), (4, .3, .6), (5, .16, .4), (6, .08, .3)))
    if funk: x = np.tanh(1.3*x)*.9
    th = filt(rng.standard_normal(len(t)), 200, 1100)*np.exp(-t/.01)*.16
    return soft_end((x + th)*np.minimum(1, t/.005)*np.where(t < d, 1, np.exp(-(t-d)/.03))*v)
def guitar(m, d, v): return filt(pluck(m, d, v, .34, .994, ((180, .5), (380, .4))), 130, 4200)
def chop(m, d, v): return filt(pluck(m, .1, v, .5, .985, ((300, .6), (600, .4)), mute=.075), 180, 4200)
def rhodes(m, d, v):
    f = hz(m); t = T(d + .25); trem = 1 + .1*np.sin(2*np.pi*3.4*t)
    x = np.sin(2*np.pi*f*t + 1.1*v*np.exp(-t/.25)*np.sin(2*np.pi*f*t)) + .1*np.sin(2*np.pi*f*7*t)*np.exp(-t/.03)
    return soft_end(x*trem*np.exp(-t/.9)*np.minimum(1, t/.004)*np.where(t < d, 1, np.exp(-(t-d)/.06))*v)
def flute(m, d, v):
    f = hz(m); t = T(d + .1); vib = np.clip((t-.2)/.3, 0, 1)*np.sin(2*np.pi*5*t); ph = 2*np.pi*np.cumsum(f*(1 + .004*vib))/SR
    air = filt(rng.standard_normal(len(t)), f, min(9000, f*4))*.05
    return soft_end((np.sin(ph) + .2*np.sin(2*ph) + .06*np.sin(3*ph) + air)*(1 + .08*vib)*np.minimum(1, t/.05)*np.where(t < d, 1, np.exp(-(t-d)/.03))*v)
def ride(v):
    t = T(.35); return (filt(rng.standard_normal(len(t)), 5500, 9500)*np.exp(-t/.07) + .25*np.sin(2*np.pi*3150*t)*np.exp(-t/.05))*np.minimum(1, t/.002)*v
def hat(v): return shaker(v, .035)
def rim(v): return wood(1150, v) if v else 0
def clap(v):
    b = np.zeros(int(SR*.16))
    for o in (0, .009, .019):
        i = int(o*SR); q = np.arange(len(b)-i)/SR; b[i:] += filt(rng.standard_normal(len(q)), 900, 2600)*np.exp(-q/.016)
    return b*v
def kick(v):
    t = T(.2); return (np.sin(2*np.pi*(70*t + 2.6*(1-np.exp(-t/.02)))) + .3*np.sin(2*np.pi*190*t)*np.exp(-t/.02))*np.exp(-t/.06)*np.minimum(1, t/.003)*v

def strut():
    """4A Strut: the original at a proud walk. Walking bass up front, ride cymbal, stop-time middle."""
    s = Song(120, 128, .16); s.lift = .1
    V = dict(Bb='A3+D4+F4', Bb7='Ab3+D4+G4', G7='B3+F4+A4', Cm='Bb3+Eb4+G4', F7='A3+Eb4+G4', Eb='Bb3+C4+G4', Ebm='Bb3+C4+Gb4', Dm='A3+C4+F4')
    W = dict(Bb='Bb2 D3 F3 A3', Bb7='Bb3 Ab3 F3 D3', Eb='Eb3 G3 Bb3 G3', Ebm='Eb3 Gb3 Bb3 Gb3', G7='G3 F3 D3 B2', Cm='C3 Eb3 G3 Gb3', F7='F3 Eb3 C3 A2', Dm='D3 F3 A3 Ab3')
    A = 'Bb Bb7 Eb Ebm Bb G7 Cm F7'.split(); Z = 'Bb Bb7 Eb Ebm Bb G7 F7 Bb'.split(); B = 'Eb Ebm Dm G7 Eb Ebm Cm F7'.split()
    for i, c in enumerate(A + Z + B + Z):
        b = i*4; stop = 16 <= i < 20
        if stop: s.play(bigbass, f'{W[c].split()[0]}:.6 -:2.4 {W[c].split()[3]}:.5 -:.5', b, .3, 0, .06); s.play(vibes, f'{V[c]}:.4 -:3.6', b, .1, -.3, .35)
        else:
            s.play(bigbass, ' '.join(w+':1' for w in W[c].split()), b, .27, 0, .06, hold=.86); s.play(vibes, f'-:1.5 {V[c]}:.4 -:1.6 {V[c]}:.4 -:.1' if i % 2 else f'{V[c]}:.4 -:1.1 {V[c]}:1 -:1.5', b, .07, -.35, .35)
            for q in (0, 1, 1.5, 2, 3, 3.5): s.add(ride(.034 if q in (1, 3) else .022), b+q, 1, .35, .15)
        for q in (1, 3): s.add(snap(.13), b+q, 1, -.3, .3)
    H = '-:.5 F5:.5 D5:.5 F5:.5 A5:.5 G5:.5 F5:1 -:.5 F5:.5 D5:.5 F5:.5 Ab5:1 -:1 G5:.5 Bb5:1 G5:.5 Eb5:1 -:1 Gb5:.5 Bb5:1 Gb5:.5 Eb5:1 -:1 F5:.5 D5:.5 -:.5 F5:.5 D5:1 -:1 F5:.5 D5:.5 -:.5 B4:.5 D5:1 -:1 '
    E1 = 'Eb5:.5 D5:.5 C5:.5 Eb5:.5 G5:1 -:1 F5:.5 Eb5:.5 C5:.5 A4:.5 -:2'; E2 = 'Eb5:.5 G5:.5 F5:.5 Eb5:.5 C5:.5 A4:.5 C5:1 Bb4:1 -:1 F5:.5 -:1.5'
    s.play(vibes, H+E1, 0, .16, .15, .35); s.play(vibes, H+E2, 32, .15, .15, .35); s.play(clarinet, H+E2, 32, .05, -.15, .4, -12)
    s.play(clarinet, 'G4:.5 Bb4:.5 D5:1 -:.5 C5:.5 Bb4:1 Gb4:.5 Bb4:.5 C5:1 -:2 F4:.5 A4:.5 C5:1 -:.5 D5:.5 A4:1 B4:.5 A4:.5 F4:1 -:2 G4:1 Bb4:.5 D5:.5 -:.5 G5:.5 F5:1 Eb5:.5 C5:.5 Bb4:1 -:2 C5:.5 Eb5:.5 G5:1 Eb5:1 C5:1 A4:.5 C5:.5 Eb5:1 -:2', 64, .12, .12, .4)
    s.play(vibes, H+E2, 96, .16, .15, .35); return s
def bossa():
    """4B Bossa: nylon guitar, soft rim clicks, a flute. Smooth and sunny, the gentlest groove."""
    s = Song(134, 128, 0); s.lift = .1
    V = dict(Eb='G3+D4+F4', Cm='G3+Bb3+Eb4', Fm='Ab3+Eb4+G4', Bb7='Ab3+D4+G4', Gm='F3+Bb3+D4', C7='E3+Bb3+D4', Ab='G3+C4+Eb4', Abm='Gb3+B3+Eb4')
    R = dict(Eb=('Eb3', 'Bb2'), Cm=('C3', 'G2'), Fm=('F2', 'C3'), Bb7=('Bb2', 'F3'), Gm=('G2', 'D3'), C7=('C3', 'G2'), Ab=('Ab2', 'Eb3'), Abm=('Ab2', 'Eb3'))
    A = 'Eb Cm Fm Bb7 Gm C7 Fm Bb7'.split(); Z = 'Eb Cm Fm Bb7 Gm C7 Bb7 Eb'.split(); B = 'Ab Abm Gm C7 Fm Abm Eb Bb7'.split()
    for i, c in enumerate(A + Z + B + Z):
        b = i*4; r, f = R[c]; s.play(bigbass, f'{r}:1.4 -:.1 {f}:.5 {f}:1.4 -:.1 {r}:.5', b, .27, 0, .06)
        for q in ((0, 1.5, 3) if i % 2 == 0 else (.5, 2, 3)):
            for j, x in enumerate(V[c].split('+')): s.add(guitar(n(x), .8*s.b, .75), b+q+j*.02, .17, -.35, .25, .003)
        for q in ((0, 1.5, 3) if i % 2 == 0 else (1, 2.5)): s.add(rim(.05), b+q, 1, .35, .3)
        for q in range(8): s.add(shaker(.026 if q % 2 == 0 else .016), b+q/2, 1, .25, .15)
        for q in (0, 2): s.add(kick(.09), b+q, 1, 0, .04)
    H = 'Bb4:.5 G4:.5 Bb4:.5 D5:1.5 C5:.5 Bb4:.5 G4:2 -:2 C5:.5 Ab4:.5 C5:.5 Eb5:1.5 D5:.5 C5:.5 D5:1 C5:.5 G4:1.5 -:1 Bb4:1.5 D5:1 F5:1.5 E5:1.5 D5:.5 Bb4:1 -:1 '
    E1 = 'C5:1 Ab4:.5 C5:1 Eb5:1.5 D5:1.5 -:2.5'; E2 = 'Ab4:1 C5:.5 D5:1 F5:1.5 G5:2 -:2'
    s.play(vibes, H+E1, 0, .15, .15, .4); s.play(flute, H+E2, 32, .1, .1, .5); s.play(vibes, '-:6 D5:.5 Eb5:.5 G5:1 -:14 D5:.5 E5:.5 G5:1 -:8', 32, .08, -.3, .5)
    s.play(flute, 'Eb5:1.5 C5:.5 G5:2 Eb5:1.5 B4:.5 Gb5:2 F5:1 D5:1 Bb4:1 D5:1 E5:2 -:2 C5:.5 Eb5:.5 Ab5:1.5 G5:.5 Eb5:1 Gb5:1.5 Eb5:.5 B4:2 Bb4:1 D5:1 F5:1 D5:1 C5:1 D5:1 -:2', 64, .1, .1, .5)
    for i, c in enumerate(B):
        for q in V[c].split('+')[1:]: s.add(pad(n(q)+12, 3.7*s.b, .5), 64+i*4, .03, -.2, .6)
    s.play(vibes, H+E2, 96, .15, .15, .4); s.play(flute, '-:24 -:4 G5:2 -:2', 96, .06, -.1, .5, -12); return s
def funk():
    """4C Funk: electric piano, claps and a bass line that does the talking. Least jazzy, most groove."""
    s = Song(106, 128, 0); s.lift = .1
    V = dict(F='A3+Eb4+G4', Bb='Ab3+D4+G4', D='C4+F#4+A4', Gm='Bb3+D4+F4', C='Bb3+D4+E4', G='B3+F4+A4'); R = dict(F='F2', Bb='Bb2', D='D3', Gm='G2', C='C3', G='G2')
    A = 'F F Bb Bb F D Gm C'.split(); Z = 'F F Bb Bb F D C F'.split(); B = 'Bb Bb F F G G C C'.split()
    def line(r, k): return [(0, .7, 0), (.75, .2, 0), (1.5, .4, 7), (2, .4, 10), (2.5, .4, 12), (3, .4, 7), (3.5, .4, 9)] if k else [(0, .4, 0), (.75, .2, 0), (1, .4, 12), (2, .4, 10), (2.5, .4, 7), (3, .2, 3), (3.25, .2, 4), (3.5, .4, 7)]
    for i, c in enumerate(A + Z + B + Z):
        b = i*4; mid = 16 <= i < 24
        for q, d, o in line(R[c], c in ('Gm', 'D') or i % 2 == 0): s.add(bigbass(n(R[c])+o, d*s.b, .85 if q in (0, 2.5) else .68, True), b+q, .3, 0, .05, .003)
        for q, d in (((0, .3), (1.5, .3), (2.75, .3)) if i % 2 == 0 else ((.5, .3), (1.75, .3), (3.5, .4))):
            for x in V[c].split('+'): s.add(rhodes(n(x), d*s.b, .7), b+q, .06 if mid else .085, -.3, .25, .003)
        for q in (1, 3): s.add(clap(.085), b+q, 1, .2, .3)
        for q in (0, 1.75, 2.5): s.add(kick(.16), b+q, 1, 0, .04, .003)
        for q in range(16): s.add(hat((.03, .009, .018, .011)[q % 4]), b+q/4, 1, .35, .1, .003)
    H = 'C5:.5 A4:.5 C5:.5 Eb5:.5 -:.5 D5:.5 C5:1 -:1 F5:.25 -:.25 Eb5:.5 C5:.5 A4:.5 -:1 D5:.5 Bb4:.5 D5:.5 G5:.5 -:.5 F5:.5 D5:1 -:1 Ab5:.25 -:.25 F5:.5 D5:.5 Bb4:.5 -:1 C5:.5 A4:.5 C5:.5 Eb5:.5 -:.5 D5:.5 C5:1 C5:.5 A4:.5 C5:.5 F#5:.5 -:.5 E5:.5 D5:1 '
    E1 = 'Bb4:.5 D5:.5 F5:.5 D5:.5 -:.5 Bb4:.5 D5:1 E5:.5 D5:.5 C5:.5 Bb4:.5 -:2'; E2 = 'E5:.5 D5:.5 Bb4:.5 D5:.5 -:.5 G4:.5 Bb4:1 A4:.5 C5:.5 F5:.5 -:2.5'
    s.play(vibes, H+E1, 0, .16, .15, .3); s.play(vibes, H+E2, 32, .16, .15, .3); s.play(marimba, H+E2, 32, .1, -.1, .3, 12)
    s.play(clarinet, 'F4:1.5 G4:.5 Bb4:2 Ab4:.5 F4:.5 D4:1 -:2 Eb4:1.5 F4:.5 A4:2 G4:.5 Eb4:.5 C4:1 -:2 D4:1.5 F4:.5 A4:2 B4:.5 A4:.5 F4:1 -:2 G4:1 Bb4:1 D5:1 E5:1 -:2 D5:.5 C5:.5 Bb4:1', 64, .12, .1, .4)
    s.play(vibes, H+E2, 96, .16, .15, .3); return s
def hotclub():
    """4D Hot club: chopping guitars, racing clarinet, bass on its toes. The jazziest and the fastest."""
    s = Song(184, 160, .1); s.lift = .1
    V = dict(C='E4+G4+A4', Cd='E4+G4+Bb4', Dm='F4+A4+C5', G7='F4+A4+B4', A7='G4+C#5+E5', E7='D4+G#4+B4', D7='F#4+A4+C5')
    W = dict(C='C3 E3 G3 E3', Cd='C#3 E3 G3 E3', Dm='D3 F3 A3 F3', G7='G3 F3 D3 B2', A7='A3 G3 E3 C#3', E7='E3 G#3 B3 G#3', D7='D3 F#3 A3 F#3'); R5 = dict(C=('C3', 'G2'), Cd=('C#3', 'G2'), Dm=('D3', 'A2'), G7=('G2', 'D3'), A7=('A2', 'E3'))
    A = 'C Cd Dm G7 C A7 Dm G7'.split(); Z = 'C Cd Dm G7 C A7 G7 C'.split(); B = 'E7 E7 A7 A7 D7 D7 Dm G7'.split()
    for i, c in enumerate(A + Z + B + Z + Z):
        b = i*4; walk = i >= 16
        if walk: s.play(bigbass, ' '.join(w+':1' for w in W[c].split()), b, .27, 0, .06, hold=.8)
        else: s.play(bigbass, f'{R5[c][0]}:1.5 -:.5 {R5[c][1]}:1.5 -:.5', b, .29, 0, .06)
        for q in range(4):
            for j, x in enumerate(V[c].split('+')): s.add(chop(n(x), .1, .8 if q % 2 else .5), b+q+j*.02, .15, -.35, .2, .003)
        if walk:
            for q in range(4): s.add(brush(.045 if q % 2 else .022, .1), b+q, 1, .3, .15)
    H = 'G5:.5 E5:.5 G5:.5 B5:.5 A5:.5 G5:.5 E5:1 G5:.5 E5:.5 G5:.5 Bb5:.5 G5:1 -:1 F5:.5 A5:.5 C6:.5 A5:.5 F5:1 D5:1 D5:.5 F5:.5 B4:1 -:2 G5:1 E5:.5 G5:.5 -:.5 E5:.5 C5:1 G5:1 E5:.5 G5:.5 -:.5 E5:.5 C#5:1 '
    E1 = 'F5:.5 E5:.5 D5:.5 F5:.5 A5:1 F5:1 F5:.5 D5:.5 B4:.5 G4:.5 -:2'; E2 = 'F5:.5 A5:.5 G5:.5 F5:.5 D5:.5 B4:.5 D5:1 C5:1 -:1 G5:.5 -:1.5'
    s.play(clarinet, H+E1, 0, .11, .12, .35, -12); s.play(clarinet, H+E2, 32, .11, .12, .35, -12); s.play(vibes, H+E2, 32, .08, -.1, .35)
    s.play(vibes, 'B4:.5 D5:.5 G#5:1.5 F#5:.5 E5:1 D5:.5 B4:.5 -:3 A4:.5 C#5:.5 G5:1.5 F#5:.5 E5:1 C#5:.5 A4:.5 -:3 A4:.5 C5:.5 F#5:1.5 E5:.5 D5:1 C5:.5 A4:.5 -:3 A4:.5 D5:.5 F5:1 A5:1 F5:1 G5:.5 F5:.5 D5:.5 B4:.5 -:2', 64, .15, .15, .35)
    s.play(clarinet, '-:5 E4:.5 G#4:.5 B4:1 -:1 -:5 E4:.5 G4:.5 A4:1 -:1 -:5 F#4:.5 A4:.5 C5:1 -:1 -:8', 64, .09, -.15, .4)
    s.play(vibes, H+E2, 96, .14, .15, .35); s.play(clarinet, '-:1 C5:1 B4:.5 A4:.5 G4:1 -:1 Bb4:1 A4:.5 G4:.5 E4:1 -:1 A4:1 G4:.5 F4:.5 D4:1 -:2 B4:.5 D5:.5 F5:1 E5:1 -:3 C#5:1 -:3 -:8', 96, .08, -.15, .4)
    s.play(clarinet, H+E2, 128, .11, .1, .35); s.play(vibes, H+E2, 128, .08, -.12, .35, -12); return s

SONGS = [('1 Tiptoe', tiptoe), ('2 Sunny Porch', porch), ('3 Toy Box Waltz', toybox), ('4 Lounge Pup', lounge), ('5 Puddle Jump', puddles),
         ('4A Strut', strut), ('4B Bossa', bossa), ('4C Funk', funk), ('4D Hot Club', hotclub)]
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for name, f in SONGS:
        if len(sys.argv) > 2 and name.split()[0] not in sys.argv[2:]: continue
        f().save(os.path.join(out, name + '.wav'))
