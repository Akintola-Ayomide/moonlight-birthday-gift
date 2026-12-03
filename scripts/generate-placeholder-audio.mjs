import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "media", "audio");
fs.mkdirSync(outDir, { recursive: true });

function writeWav(filename, durationSec, sampleFn) {
  const sampleRate = 22050;
  const numSamples = Math.floor(sampleRate * durationSec);
  const buffer = Buffer.alloc(44 + numSamples * 2);

  // RIFF header
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20); // Linear PCM
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const sample = Math.max(-1, Math.min(1, sampleFn(t, durationSec)));
    buffer.writeInt16LE(Math.floor(sample * 32767), 44 + i * 2);
  }

  fs.writeFileSync(path.join(outDir, filename), buffer);
}

// 1. Warm cinematic ambient pad (background-music.wav)
writeWav("background-music.wav", 16, (t, dur) => {
  const env = Math.min(1, t / 1.5) * Math.min(1, (dur - t) / 1.5);
  const chords = [
    [220.0, 277.18, 329.63, 415.3], // Amaj7
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 207.65, 246.94, 329.63], // Emaj/E6
  ];
  const idx = Math.floor((t / dur) * chords.length) % chords.length;
  const chord = chords[idx];
  let sum = 0;
  for (const f of chord) {
    sum += Math.sin(2 * Math.PI * f * t) * 0.14 + Math.sin(2 * Math.PI * f * 0.5 * t) * 0.06;
  }
  return sum * env * 0.5;
});

// 2. Voice-note placeholder: warm lo-fi Rhodes-style tone (voice-note.wav)
writeWav("voice-note.wav", 12, (t, dur) => {
  const env = Math.min(1, t / 0.5) * Math.min(1, (dur - t) / 0.8);
  const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
  const step = Math.floor(t / 2) % notes.length;
  const localT = t % 2;
  const noteEnv = Math.exp(-localT * 1.4);
  const f = notes[step];
  const tone =
    Math.sin(2 * Math.PI * f * t) * 0.35 +
    Math.sin(2 * Math.PI * f * 2 * t) * 0.12 * Math.exp(-localT * 3);
  return tone * noteEnv * env * 0.45;
});

// 3. Gentle music-box Happy Birthday melody (birthday-song.wav)
const hbNotes = [
  [261.63, 0.4], [261.63, 0.4], [293.66, 0.8], [261.63, 0.8], [349.23, 0.8], [329.63, 1.4],
  [261.63, 0.4], [261.63, 0.4], [293.66, 0.8], [261.63, 0.8], [392.0, 0.8], [349.23, 1.4],
  [261.63, 0.4], [261.63, 0.4], [523.25, 0.8], [440.0, 0.8], [349.23, 0.8], [329.63, 0.8], [293.66, 1.2],
];
writeWav("birthday-song.wav", 13.5, (t) => {
  let acc = 0;
  for (const [freq, dur] of hbNotes) {
    if (t >= acc && t < acc + dur) {
      const lt = t - acc;
      const env = Math.min(1, lt / 0.02) * Math.exp(-lt * 3.2);
      return (Math.sin(2 * Math.PI * freq * t) + 0.25 * Math.sin(2 * Math.PI * freq * 2 * t)) * env * 0.32;
    }
    acc += dur;
  }
  return 0;
});

// 4. Three distinct playful outtake clips
[1, 2, 3].forEach((n) => {
  writeWav(`outtake-${n}.wav`, 6, (t, dur) => {
    const env = Math.min(1, t / 0.1) * Math.min(1, (dur - t) / 0.3);
    const base = 240 + n * 55;
    const beat = Math.floor(t * 3);
    const lt = (t * 3) % 1;
    const freq = base * (1 + ((beat + n) % 4) * 0.18);
    const pulse = Math.exp(-lt * 5);
    return Math.sin(2 * Math.PI * freq * t) * pulse * env * 0.35;
  });
});

console.log("Generated placeholder audio files in public/media/audio/");
