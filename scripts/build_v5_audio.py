#!/usr/bin/env python3
"""
Bharat Traffic Escape V5.0.0 - Original High-Fidelity Stereo Audio Generator.
Produces rich stereo OGG Vorbis music tracks, environmental ambience loops,
and sampled SFX using numpy synthesis + ffmpeg encoding (100% original, zero copyrighted samples).
"""
import math
import os
import subprocess
import tempfile
import wave
import numpy as np

AUDIO_DIR = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "audio")
os.makedirs(AUDIO_DIR, exist_ok=True)
SR = 44100


def write_ogg(out_name, stereo, bitrate="192k"):
    stereo = np.clip(stereo, -0.96, 0.96)
    pcm = (stereo * 32767.0).astype(np.int16)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        wav_path = tf.name
    try:
        with wave.open(wav_path, "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(SR)
            wf.writeframes(pcm.tobytes())
        out_path = os.path.join(AUDIO_DIR, out_name)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", wav_path,
             "-c:a", "libvorbis", "-b:a", bitrate, out_path],
            check=True,
        )
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)


def pluck(freq, dur, sr=SR):
    n = int(dur * sr)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * freq * t) * 0.55
           + np.sin(2 * np.pi * freq * 2 * t) * 0.25
           + np.sin(2 * np.pi * freq * 3 * t) * 0.12
           + np.sin(2 * np.pi * freq * 0.5 * t) * 0.15)
    env = np.exp(-t * 4.2) * (1.0 - np.exp(-t * 140.0))
    return sig * env


def tabla_hit(f0, f1, dur, sr=SR):
    n = int(dur * sr)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = f1 + (f0 - f1) * np.exp(-t * 18.0)
    phase = 2 * np.pi * np.cumsum(freq) / sr
    return np.sin(phase) * np.exp(-t * 11.0)


def mix_at(buf, mono, start_sec, pan=0.0, gain=1.0):
    i0 = int(start_sec * SR)
    i1 = min(len(buf), i0 + len(mono))
    if i0 >= len(buf) or i1 <= i0:
        return
    seg = mono[:i1 - i0] * gain
    lg = math.sqrt(0.5 * (1.0 - max(-1.0, min(1.0, pan))))
    rg = math.sqrt(0.5 * (1.0 + max(-1.0, min(1.0, pan))))
    buf[i0:i1, 0] += seg * lg
    buf[i0:i1, 1] += seg * rg


def add_stereo_reverb(buf, delay_ms=130, decay=0.34):
    d = int(SR * delay_ms / 1000.0)
    out = buf.copy()
    out[d:, 0] += buf[:-d, 1] * decay
    out[d:, 1] += buf[:-d, 0] * decay
    d2 = int(d * 1.7)
    out[d2:, 0] += buf[:-d2, 0] * (decay * 0.55)
    out[d2:, 1] += buf[:-d2, 1] * (decay * 0.55)
    return out


def build_music_tracks():
    # 1. Indian Lounge (Daytime City / Menu) — 48s warm Yaman/major-pentatonic groove
    dur = 48.0
    buf = np.zeros((int(dur * SR), 2), dtype=np.float32)
    t = np.linspace(0, dur, len(buf), endpoint=False)
    # Warm stereo tanpura drone (D3 + A3 + D4)
    drone = (np.sin(2 * np.pi * 146.83 * t) * 0.09
             + np.sin(2 * np.pi * 220.0 * t + 0.3) * 0.06
             + np.sin(2 * np.pi * 293.66 * t) * 0.035)
    lfo = 0.72 + 0.28 * np.sin(2 * np.pi * 0.125 * t)
    buf[:, 0] += drone * lfo
    buf[:, 1] += drone * (1.0 - 0.2 * np.sin(2 * np.pi * 0.125 * t))

    scale = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99]
    rng = np.random.default_rng(11)
    beat = 0.5
    for step in range(int(dur / beat)):
        ts = step * beat
        if step % 2 == 0 or rng.random() > 0.45:
            f = scale[int(rng.integers(0, len(scale)))]
            mix_at(buf, pluck(f, 0.9), ts, pan=float(rng.uniform(-0.55, 0.55)), gain=0.16)
        if step % 8 in (0, 3, 6):
            mix_at(buf, tabla_hit(140, 72, 0.35), ts, pan=-0.25, gain=0.26)
        if step % 8 in (2, 4, 7):
            mix_at(buf, tabla_hit(360, 250, 0.16), ts, pan=0.35, gain=0.14)
    buf = add_stereo_reverb(buf, 145, 0.32)
    write_ogg("bgm_indian_lounge.ogg", buf, bitrate="192k")

    # 2. Highway Drive (NH-48 / Time Attack) — 44s energetic upbeat pulse
    dur2 = 44.0
    b2 = np.zeros((int(dur2 * SR), 2), dtype=np.float32)
    chords = [(110.0, 220.0, 277.18, 329.63), (98.0, 196.0, 246.94, 293.66),
              (130.81, 261.63, 329.63, 392.0), (146.83, 293.66, 369.99, 440.0)]
    step_s = 0.25
    for s in range(int(dur2 / step_s)):
        ts = s * step_s
        ch = chords[(s // 16) % len(chords)]
        # Driving bass
        if s % 2 == 0:
            mix_at(b2, pluck(ch[0], 0.24), ts, pan=0.0, gain=0.28)
        # Arpeggio lead
        f = ch[1 + (s % 3)]
        mix_at(b2, pluck(f * (2.0 if s % 8 == 7 else 1.0), 0.22), ts, pan=0.45 * math.sin(s * 0.7), gain=0.14)
        # Kick & hi-hat feel
        if s % 4 == 0:
            mix_at(b2, tabla_hit(150, 52, 0.22), ts, pan=0.0, gain=0.36)
        if s % 4 == 2:
            n = int(0.055 * SR)
            hat = rng.normal(0, 1, n).astype(np.float32) * np.exp(-np.linspace(0, 6, n))
            mix_at(b2, hat, ts, pan=0.3, gain=0.08)
    b2 = add_stereo_reverb(b2, 110, 0.26)
    write_ogg("bgm_highway_drive.ogg", b2, bitrate="192k")

    # 3. Monsoon Night (Rain / Night Drive) — 48s calm chill Rhodes pad + droplets
    dur3 = 48.0
    b3 = np.zeros((int(dur3 * SR), 2), dtype=np.float32)
    t3 = np.linspace(0, dur3, len(b3), endpoint=False)
    pad_freqs = [174.61, 220.0, 261.63, 329.63]
    for i, pf in enumerate(pad_freqs):
        wave_p = np.sin(2 * np.pi * pf * t3 + i * 0.4) * 0.055
        b3[:, i % 2] += wave_p * (0.65 + 0.35 * np.sin(2 * np.pi * (0.06 + i * 0.02) * t3))
    drops = [349.23, 440.0, 523.25, 659.25, 698.46]
    for step in range(int(dur3 / 1.5)):
        if rng.random() > 0.28:
            f = drops[int(rng.integers(0, len(drops)))]
            mix_at(b3, pluck(f, 1.4), step * 1.5 + float(rng.uniform(0, 0.3)), pan=float(rng.uniform(-0.7, 0.7)), gain=0.11)
    b3 = add_stereo_reverb(b3, 190, 0.40)
    write_ogg("bgm_monsoon_night.ogg", b3, bitrate="192k")


def build_ambience():
    rng = np.random.default_rng(77)
    # Stereo Monsoon Rain loop (36s)
    n = int(36.0 * SR)
    raw_l = rng.normal(0, 1, n).astype(np.float32)
    raw_r = rng.normal(0, 1, n).astype(np.float32)
    # Simple moving-average smoothing for soft warm rain hiss
    k = np.ones(14, dtype=np.float32) / 14.0
    rain_l = np.convolve(raw_l, k, mode="same") * 0.45
    rain_r = np.convolve(raw_r, k, mode="same") * 0.45
    # Subtle distant soft thunder swell at t=12s & t=27s
    t = np.linspace(0, 36.0, n, endpoint=False)
    for tc in (12.0, 27.0):
        env = np.exp(-((t - tc) ** 2) / (2.0 * (1.8 ** 2)))
        th = np.convolve(rng.normal(0, 1, n).astype(np.float32), np.ones(120, dtype=np.float32) / 120.0, mode="same")
        rain_l += th * env * 0.55
        rain_r += th * env * 0.50
    write_ogg("amb_rain_stereo.ogg", np.stack([rain_l, rain_r], axis=-1), bitrate="160k")

    # Subtle City Traffic hum (24s)
    nc = int(24.0 * SR)
    c_l = np.convolve(rng.normal(0, 1, nc).astype(np.float32), np.ones(90, dtype=np.float32) / 90.0, mode="same") * 0.45
    c_r = np.convolve(rng.normal(0, 1, nc).astype(np.float32), np.ones(90, dtype=np.float32) / 90.0, mode="same") * 0.45
    write_ogg("amb_city_traffic.ogg", np.stack([c_l, c_r], axis=-1), bitrate="128k")


def build_sfx():
    def tone_seq(parts):
        tot = max(s + d for _, _, s, d, _ in parts) + 0.08
        b = np.zeros((int(tot * SR), 2), dtype=np.float32)
        for f0, f1, st, d, g in parts:
            n = int(d * SR)
            t = np.linspace(0, d, n, endpoint=False)
            fr = np.linspace(f0, f1, n)
            ph = 2 * np.pi * np.cumsum(fr) / SR
            env = np.sin(np.pi * np.linspace(0, 1, n)) ** 0.45
            mix_at(b, np.sin(ph) * env + 0.25 * np.sin(2 * ph) * env, st, 0.0, g)
        return b

    write_ogg("sfx_horn_car.ogg", tone_seq([(415, 415, 0.0, 0.12, 0.35), (523, 523, 0.0, 0.12, 0.25), (415, 415, 0.16, 0.15, 0.35), (523, 523, 0.16, 0.15, 0.25)]), "128k")
    write_ogg("sfx_horn_truck.ogg", tone_seq([(185, 178, 0.0, 0.36, 0.42), (233, 226, 0.0, 0.36, 0.32)]), "128k")
    write_ogg("sfx_horn_auto.ogg", tone_seq([(620, 620, 0.0, 0.09, 0.30), (620, 620, 0.13, 0.10, 0.30)]), "128k")
    write_ogg("sfx_siren.ogg", tone_seq([(660, 960, 0.0, 0.18, 0.32), (960, 660, 0.18, 0.18, 0.32)]), "128k")
    write_ogg("sfx_win.ogg", tone_seq([(523.25, 523.25, 0.0, 0.22, 0.32), (659.25, 659.25, 0.10, 0.24, 0.32), (783.99, 783.99, 0.20, 0.28, 0.35), (1046.5, 1046.5, 0.30, 0.55, 0.38)]), "128k")
    write_ogg("sfx_fail.ogg", tone_seq([(340, 250, 0.0, 0.22, 0.30), (240, 140, 0.18, 0.38, 0.32)]), "128k")
    write_ogg("sfx_coin.ogg", tone_seq([(988, 1318, 0.0, 0.12, 0.30), (1318, 1760, 0.08, 0.20, 0.28)]), "128k")
    write_ogg("sfx_unlock.ogg", tone_seq([(440, 660, 0.0, 0.12, 0.30), (660, 990, 0.09, 0.18, 0.34), (990, 1320, 0.18, 0.24, 0.30)]), "128k")
    write_ogg("sfx_bump.ogg", tone_seq([(140, 62, 0.0, 0.14, 0.42)]), "128k")
    write_ogg("sfx_click.ogg", tone_seq([(580, 390, 0.0, 0.06, 0.25)]), "128k")


def main():
    print("Generating V5.0.0 Stereo Music Tracks (3x ~48s)...")
    build_music_tracks()
    print("Generating Stereo Rain & City Ambience Loops...")
    build_ambience()
    print("Generating Sampled Stereo SFX Pack...")
    build_sfx()
    print("SUCCESS: All V5.0.0 Studio Audio generated!")


if __name__ == "__main__":
    main()
