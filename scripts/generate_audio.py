#!/usr/bin/env python3
"""
Generate original lightweight Indian-inspired ambient lounge music loop
(Raga-Bhupali inspired pentatonic plucked motif + warm tanpura drone + soft tabla-like pulse).
Encoded via ffmpeg to mono 48kbps OGG (~90-140 KB total!) for ultra-small APK size.
"""
import os
import subprocess
import wave
import numpy as np

SR = 22050
DURATION = 16.0  # seamless 16-second loop
N = int(SR * DURATION)
t = np.linspace(0, DURATION, N, endpoint=False)

# Base C4 / G3 warm tanpura drone (soft low volume)
drone = (
    0.16 * np.sin(2 * np.pi * 130.81 * t)
    + 0.09 * np.sin(2 * np.pi * 196.00 * t)
    + 0.05 * np.sin(2 * np.pi * 261.63 * t)
)
# Gentle breathing modulation
drone *= 0.72 + 0.28 * np.sin(2 * np.pi * (1.0 / 8.0) * t)

# Raga Bhupali pentatonic notes (C4 D4 E4 G4 A4 C5 D5 E5)
melody_notes = [
    (0.0, 261.63), (1.0, 293.66), (2.0, 329.63), (3.0, 392.00),
    (4.0, 440.00), (5.0, 392.00), (6.0, 329.63), (7.0, 293.66),
    (8.0, 329.63), (9.0, 392.00), (10.0, 440.00), (11.0, 523.25),
    (12.0, 440.00), (13.0, 392.00), (14.0, 329.63), (15.0, 293.66),
]

melody = np.zeros(N)
for start_s, freq in melody_notes:
    idx0 = int(start_s * SR)
    dur_s = 1.4
    cnt = int(dur_s * SR)
    tt = np.arange(cnt) / SR
    env = np.minimum(1.0, tt / 0.025) * np.exp(-tt * 2.4)
    # Warm plucked sitar-like harmonic blend
    sig = (0.65 * np.sin(2 * np.pi * freq * tt) + 0.25 * np.sin(4 * np.pi * freq * tt) + 0.1 * np.sin(6 * np.pi * freq * tt)) * env * 0.24
    for k in range(cnt):
        pos = (idx0 + k) % N
        melody[pos] += sig[k]

# Gentle soft rhythmic pulse (subtle wooden/tabla tap every 0.5s)
perc = np.zeros(N)
for beat in range(int(DURATION * 2)):
    start_s = beat * 0.5
    idx0 = int(start_s * SR)
    cnt = int(0.14 * SR)
    tt = np.arange(cnt) / SR
    is_accent = (beat % 4 == 0)
    f0 = 155.0 if is_accent else 245.0
    freq_sweep = f0 * np.exp(-tt * 14.0)
    phase = 2 * np.pi * np.cumsum(freq_sweep) / SR
    amp = 0.13 if is_accent else 0.065
    tap = np.sin(phase) * np.exp(-tt * 26.0) * amp
    for k in range(cnt):
        perc[(idx0 + k) % N] += tap[k]

mix = drone * 0.55 + melody * 0.95 + perc * 0.85
# Soft fade normalization
max_abs = np.max(np.abs(mix))
if max_abs > 0:
    mix = mix / max_abs * 0.78

out_dir = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "audio")
os.makedirs(out_dir, exist_ok=True)
wav_path = os.path.join(out_dir, "bgm_indian_lounge.wav")
ogg_path = os.path.join(out_dir, "bgm_indian_lounge.ogg")

pcm = np.int16(np.clip(mix, -1.0, 1.0) * 32767)
with wave.open(wav_path, "wb") as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())

subprocess.run([
    "ffmpeg", "-y", "-i", wav_path,
    "-c:a", "libvorbis", "-q:a", "2", "-ac", "1",
    ogg_path
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

os.remove(wav_path)
print(f"Generated {ogg_path} ({os.path.getsize(ogg_path) // 1024} KB)")
