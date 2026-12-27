"""Bunyi khas Run or Fight: pasar malam, peti, papan, kotak obat, tutup peti, gerobak.
Deterministik dari generator berbenih mesin."""
import numpy as np
from mesin.suara.perkakas import *


def _rapi(x, puncak=0.8):
    x = np.asarray(x, float)
    return rata(tepi(x, masuk=0.003, keluar=0.05), puncak) if len(x) else x


def _ledak(r, m, lo, hi, luruh):
    m = max(2, m)
    return pita(desis(r, m), lo, hi) * np.exp(-waktu(m) / luruh)


def _thump(r, n, f=95, kuat=1.0):
    y = np.zeros(n)
    badan = pukul(r, min(n, int(0.32 * SR)),
                  [(f, 0.85, 0.09), (f * 2.1, 0.4, 0.045), (f * 3.7, 0.2, 0.02)], acak=0.03)
    taruh(y, badan * kuat, 0)
    taruh(y, _ledak(r, min(n, int(0.12 * SR)), 900, 5200, 0.025) * 0.5 * kuat, 0)
    return _rapi(y, 0.88)


def night_market(r, n):
    t = waktu(n)
    udara = rendah(desis(r, n), 520) * 0.22 * (0.75 + 0.25 * pelan(r, n, 1.7))
    jauh = rendah(desis(r, n), 130) * 0.3 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 19.0)) ** 2
    y = udara + jauh
    # Lonceng lampion sesekali, tetap polanya.
    for i, dt in enumerate(np.arange(2.5, n / SR - 1, 7.3)):
        taruh(y, pukul(r, int(0.5 * SR), [(1560 + 180 * (i % 3), 0.16, 0.16)], acak=0.01), dt)
    return _rapi(y, 0.4)


def grab_strap(r, n):
    y = _ledak(r, n, 1200, 6000, 0.14) * 0.8
    taruh(y, _thump(r, n, 130, 0.55), 0.08)
    return _rapi(y)


def market_chase(r, n):
    return _rapi(rendah(desis(r, n), 900) * 0.35 * (0.7 + 0.3 * pelan(r, n, 3.1)), 0.5)


def crate_land(r, n):
    return _thump(r, n, 82, 1.0)


def crate_crash(r, n):
    y = _thump(r, n, 68, 1.0)
    for dt in (0.05, 0.16, 0.3, 0.48):
        taruh(y, _ledak(r, min(n, int(0.2 * SR)), 700, 6500, 0.05) * 0.75, dt)
        taruh(y, pukul(r, min(n, int(0.18 * SR)), [(210, 0.5, 0.05), (430, 0.3, 0.03)], acak=0.06), dt)
    return _rapi(y, 0.92)


def plank_creak(r, n):
    t = waktu(n)
    y = np.sin(2 * np.pi * (118 + 34 * np.sin(2 * np.pi * 1.9 * t)) * t) * 0.16
    y *= (0.45 + 0.55 * np.abs(np.sin(np.pi * 1.9 * t)))
    y += pita(desis(r, n), 500, 2400) * 0.12
    return _rapi(y, 0.55)


def ankle_twist(r, n):
    y = _thump(r, n, 105, 0.8)
    taruh(y, _ledak(r, min(n, int(0.16 * SR)), 1800, 7000, 0.03) * 0.6, 0.02)
    return _rapi(y)


def strap_tear(r, n):
    y = _ledak(r, n, 900, 7500, 0.2)
    taruh(y, _ledak(r, n, 1400, 8000, 0.08) * 0.8, 0.18)
    return _rapi(y, 0.75)


def box_fall(r, n):
    y = np.zeros(n)
    for dt, f in ((0.0, 340), (0.24, 280), (0.45, 230)):
        taruh(y, pukul(r, min(n, int(0.22 * SR)), [(f, 0.65, 0.05), (f * 2.4, 0.3, 0.025)], acak=0.04), dt)
    taruh(y, _ledak(r, min(n, int(0.3 * SR)), 1000, 6000, 0.05) * 0.5, 0)
    return _rapi(y, 0.85)


def box_stomp(r, n):
    y = _thump(r, n, 74, 1.0)
    taruh(y, _ledak(r, min(n, int(0.25 * SR)), 1600, 8500, 0.035) * 0.95, 0.01)
    taruh(y, pukul(r, min(n, int(0.3 * SR)), [(520, 0.45, 0.04), (1180, 0.3, 0.02)], acak=0.05), 0.02)
    return _rapi(y, 0.94)


def breath(r, n):
    t = waktu(n)
    y = pita(desis(r, n), 600, 3200) * np.sin(np.pi * np.clip(t / (n / SR), 0, 1)) ** 2 * 0.8
    return _rapi(y, 0.6)


def lid_grab(r, n):
    y = _ledak(r, n, 600, 4200, 0.1) * 0.8
    taruh(y, pukul(r, min(n, int(0.25 * SR)), [(190, 0.6, 0.06), (390, 0.3, 0.03)], acak=0.04), 0.05)
    return _rapi(y)


def lid_hit(r, n):
    y = _thump(r, n, 88, 1.0)
    taruh(y, _ledak(r, min(n, int(0.3 * SR)), 1200, 9000, 0.04) * 1.0, 0)
    taruh(y, pukul(r, min(n, int(0.4 * SR)), [(260, 0.7, 0.07), (640, 0.4, 0.035), (1320, 0.22, 0.018)], acak=0.05), 0)
    return _rapi(y, 0.95)


def rope_snare(r, n):
    y = _ledak(r, n, 1500, 8000, 0.12)
    taruh(y, pukul(r, min(n, int(0.35 * SR)), [(880, 0.28, 0.09)], acak=0.02), 0.12)
    return _rapi(y, 0.8)


def cart_crash(r, n):
    y = _thump(r, n, 62, 1.0)
    for dt in (0.03, 0.2, 0.42, 0.66):
        taruh(y, pukul(r, min(n, int(0.3 * SR)), [(170 + dt * 120, 0.55, 0.06), (520, 0.3, 0.03)], acak=0.06), dt)
        taruh(y, _ledak(r, min(n, int(0.2 * SR)), 800, 7000, 0.05) * 0.7, dt)
    return _rapi(y, 0.94)


def box_pickup(r, n):
    y = _ledak(r, n, 900, 5000, 0.09) * 0.6
    taruh(y, pukul(r, min(n, int(0.2 * SR)), [(300, 0.4, 0.04)], acak=0.03), 0.08)
    return _rapi(y, 0.65)


def limp_run(r, n):
    y = np.zeros(n)
    for i, dt in enumerate(np.arange(0, n / SR - 0.2, 0.42)):
        taruh(y, _thump(r, min(n, int(0.2 * SR)), 92 if i % 2 else 78, 0.55), dt)
    return _rapi(y, 0.7)


def night_calm(r, n):
    y = rendah(desis(r, n), 480) * 0.25
    taruh(y, pukul(r, min(n, int(0.7 * SR)), [(1560, 0.18, 0.22)], acak=0.01), 0.25)
    return _rapi(y, 0.45)
