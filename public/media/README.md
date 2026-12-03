# Media Asset Directory

Organised media slots for **Mercy — A Feature Presentation**:

## Folders
- `audio/`
  - `background-music.wav` — Persistent soundtrack toggled by the floating music control.
  - `voice-note.wav` — Ayo's voice note played on the Side A Turntable.
  - `birthday-song.wav` — Music-box birthday melody for the cake & candle finale.
  - `outtake-1.wav`, `outtake-2.wav`, `outtake-3.wav` — Audio clips for the 3 Outtakes.
- `gallery/`
  - Optional local overrides for the 26 memories (`memory-01.jpg` ... `memory-26.mp4`). Currently configured in `src/data/content.ts` to stream from the verified Cloudinary assets.
- `video/`
  - `outro-message.mp4` — Optional local video file for Ayo's final "PLAY ME" video message in the Outro TV room.
- `images/`
  - `poster-1.jpg`, `poster-2.jpg`, `poster-3.jpg` — Artwork for the 3 "How I'd Describe You" posters.

Replace any placeholder file with the client's final media using the same filename, or update the paths in `src/data/content.ts`.
