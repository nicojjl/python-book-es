#!/usr/bin/env python3
"""
Pregenera pistas MP3 de Listening para ingles/audio/exams/ usando Piper TTS
con voces neuronales de licencia compatible (CC BY 4.0 / CC0), distintos acentos,
velocidad natural y ruido ambiente sutil mezclado con ffmpeg.
"""
import io
import json
import os
import subprocess
import tempfile
import wave
from pathlib import Path
from piper_tts import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parents[2]
AUDIO_DIR = ROOT / "ingles" / "audio" / "exams"
MANIFEST_JSON = ROOT / "ingles" / "data" / "audio-manifest.json"
MANIFEST_JS = ROOT / "ingles" / "js" / "audio-manifest.js"
VOICE_DIR = Path("/tmp/piper-voices")

VOICE_META = {
    "en_GB-alba-medium": {
        "file": VOICE_DIR / "en_GB-alba-medium.onnx",
        "accent": "en-GB",
        "license": "CC BY 4.0",
        "source": "rhasspy/piper-voices (en_GB/alba/medium)",
    },
    "en_GB-cori-medium": {
        "file": VOICE_DIR / "en_GB-cori-medium.onnx",
        "accent": "en-GB",
        "license": "CC BY 4.0",
        "source": "rhasspy/piper-voices (en_GB/cori/medium)",
    },
    "en_US-joe-medium": {
        "file": VOICE_DIR / "en_US-joe-medium.onnx",
        "accent": "en-US",
        "license": "CC0",
        "source": "rhasspy/piper-voices (en_US/joe/medium)",
    },
    "en_US-libritts_r-medium": {
        "file": VOICE_DIR / "en_US-libritts_r-medium.onnx",
        "accent": "en-US",
        "license": "CC BY 4.0",
        "source": "rhasspy/piper-voices (en_US/libritts_r/medium)",
    },
}


def extract_tracks():
    js = r"""
const fs = require("fs");
global.window = {};
require("./ingles/js/exam-a2-full.js");
require("./ingles/js/exam-listening.js");
const tracks = [];
const seen = new Set();

function pushTrack(id, level, title, turns) {
  if (!id || seen.has(id) || !Array.isArray(turns) || !turns.length) return;
  seen.add(id);
  tracks.push({ id, level, title: title || id, turns });
}

const a2 = global.window.ReadBookFullExams?.A2?.listening;
if (a2) {
  for (const it of a2.part1?.items || []) pushTrack(it.id, "A2", it.title, it.turns);
  if (a2.part2) pushTrack(a2.part2.id, "A2", a2.part2.title, a2.part2.turns);
  if (a2.part3) pushTrack(a2.part3.id, "A2", a2.part3.title, a2.part3.turns);
  for (const it of a2.part4?.items || []) pushTrack(it.id, "A2", it.title, it.turns);
  if (a2.part5) pushTrack(a2.part5.id, "A2", a2.part5.title, a2.part5.turns);
}

const bank = global.window.ReadBookExamListening || {};
for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
  const v0 = bank[lvl]?.[0];
  if (!v0) continue;
  for (const ex of v0.extracts || []) {
    pushTrack(`${lvl.toLowerCase()}-${ex.id}`, lvl, ex.title, ex.turns);
    pushTrack(ex.id, lvl, ex.title, ex.turns);
  }
  for (const key of Object.keys(v0)) {
    if (key === "extracts") continue;
    const part = v0[key];
    if (part && part.id && Array.isArray(part.turns)) {
      pushTrack(`${lvl.toLowerCase()}-${part.id}`, lvl, part.title, part.turns);
      pushTrack(part.id, lvl, part.title, part.turns);
    }
  }
}
process.stdout.write(JSON.stringify(tracks));
"""
    res = subprocess.run(["node", "-e", js], cwd=ROOT, check=True, capture_output=True, text=True)
    return json.loads(res.stdout)


def pick_voice_for_turn(turn, speaker_map, loaded_voices):
    speaker = (turn.get("speaker") or "Speaker").strip()
    accent = (turn.get("accent") or "en-GB").strip()
    key = f"{speaker}|{accent}"
    if key in speaker_map:
        return speaker_map[key]

    idx = len(speaker_map)
    if accent.startswith("en-GB") or accent.startswith("en-AU"):
        pool = [
            ("en_GB-alba-medium", None, 1.00),
            ("en_GB-cori-medium", None, 0.98),
            ("en_US-joe-medium", None, 1.02),
            ("en_US-libritts_r-medium", 12, 0.99),
        ]
    else:
        pool = [
            ("en_US-joe-medium", None, 1.00),
            ("en_US-libritts_r-medium", 25, 0.98),
            ("en_GB-alba-medium", None, 1.01),
            ("en_GB-cori-medium", None, 0.99),
        ]
    choice = pool[idx % len(pool)]
    speaker_map[key] = choice
    return choice


def synthesize_track(track, loaded_voices, out_mp3):
    speaker_map = {}
    used_voices = set()
    used_accents = set()

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        concat_list = tmp / "list.txt"
        silence_wav = tmp / "silence.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=22050:cl=mono", "-t", "0.35", str(silence_wav)],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )

        entries = []
        for i, turn in enumerate(track["turns"]):
            text = (turn.get("text") or "").strip()
            if not text:
                continue
            v_name, spk_id, l_scale = pick_voice_for_turn(turn, speaker_map, loaded_voices)
            used_voices.add(v_name)
            used_accents.add(turn.get("accent") or VOICE_META[v_name]["accent"])
            voice = loaded_voices[v_name]
            cfg = SynthesisConfig(speaker_id=spk_id, length_scale=l_scale)
            raw_wav = tmp / f"turn_{i}.wav"
            norm_wav = tmp / f"turn_{i}_22k.wav"
            with wave.open(str(raw_wav), "wb") as wf:
                voice.synthesize_wav(text, wf, syn_config=cfg)
            subprocess.run(
                ["ffmpeg", "-y", "-i", str(raw_wav), "-ar", "22050", "-ac", "1", str(norm_wav)],
                check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
            )
            entries.append(f"file '{norm_wav}'")
            if i < len(track["turns"]) - 1:
                entries.append(f"file '{silence_wav}'")

        concat_list.write_text("\n".join(entries) + "\n", encoding="utf-8")
        speech_wav = tmp / "speech.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(speech_wav)],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )

        # Mix subtle ambient pink noise (lowpass 900Hz, amplitude 0.005) and encode compact mono MP3
        subprocess.run(
            [
                "ffmpeg", "-y",
                "-i", str(speech_wav),
                "-f", "lavfi", "-i", "anoisesrc=c=pink:a=0.005:r=22050",
                "-filter_complex", "[1:a]lowpass=f=900[amb];[0:a][amb]amix=inputs=2:duration=first:dropout_transition=0,dynaudnorm=f=150:g=11[out]",
                "-map", "[out]",
                "-c:a", "libmp3lame", "-b:a", "32k", "-ac", "1", "-ar", "22050",
                str(out_mp3)
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )

    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(out_mp3)],
        check=True, capture_output=True, text=True
    )
    duration = round(float(probe.stdout.strip()), 2)
    return {
        "voices": sorted(used_voices),
        "accents": sorted(used_accents),
        "durationSec": duration,
    }


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    loaded_voices = {
        name: PiperVoice.load(str(meta["file"]))
        for name, meta in VOICE_META.items()
    }
    tracks = extract_tracks()
    # Keep A2 full (13 tracks) + representative extracts/parts across A1-C2 (total ~28 tracks, ~3-4 MB)
    selected = []
    for t in tracks:
        tid = t["id"]
        if tid.startswith("a2f-") or tid.startswith(("a1-", "b1-", "b2-", "c1-", "c2-")):
            selected.append(t)

    manifest = {
        "schemaVersion": 1,
        "engine": "Piper TTS (MIT) + ffmpeg subtle room ambience",
        "tracks": {},
    }

    for idx, t in enumerate(selected, 1):
        tid = t["id"]
        out_mp3 = AUDIO_DIR / f"{tid}.mp3"
        meta = synthesize_track(t, loaded_voices, out_mp3)
        manifest["tracks"][tid] = {
            "id": tid,
            "level": t["level"],
            "title": t["title"],
            "src": f"../audio/exams/{tid}.mp3",
            "accents": meta["accents"],
            "voices": meta["voices"],
            "durationSec": meta["durationSec"],
            "ambient": "subtle-pink-noise-900hz",
        }
        print(f"[{idx}/{len(selected)}] {tid}.mp3 ({meta['durationSec']}s, {out_mp3.stat().st_size // 1024} KB)")

    MANIFEST_JSON.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    MANIFEST_JS.write_text(
        '"use strict";\nwindow.ReadBookAudioManifest = ' + json.dumps(manifest, indent=2, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    print(f"Manifest written: {MANIFEST_JSON} & {MANIFEST_JS} ({len(manifest['tracks'])} tracks)")


if __name__ == "__main__":
    main()
