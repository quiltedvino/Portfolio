---
title: "Refrain"
description: "A local editor for replacing lyrics in an existing song recording."
status: "Functional local application; release status unverified"
placeholder: false
featured: false
problem: "Changing lyrics in a recording while retaining its accompaniment, melody, and phrasing requires coordinating transcription, vocal generation, and audio mixing."
solution: "Refrain separates and transcribes an uploaded recording, guides replacement vocals with the source performance, and mixes edits back into the song."
features:
  - "Import WAV, MP3, or FLAC recordings and audition the original, vocal, and instrumental tracks."
  - "Edit a selected passage or match a whole-song lyric rewrite to timed phrases."
  - "Review and correct source lyrics and word timing, and compare syllable estimates."
  - "Generate replacement vocals or record a user performance, then compare saved takes."
  - "Adjust passage levels and export a 44.1 kHz stereo, 24-bit PCM WAV."
  - "Save projects and reuse completed processing stages when their inputs still match."
technologies:
  - "Python"
  - "Flask"
  - "JavaScript, HTML, and CSS"
  - "PyTorch"
  - "Mel-Band RoFormer"
  - "Whisper"
  - "SoulX-Singer and Vevo2"
  - "FFmpeg"
implementation: "A loopback Flask editor and command-line interface share a staged Python pipeline for audio decoding, stem separation, transcription, musical analysis, lyric alignment, singing, and reconstruction. Local project manifests and cached artifacts support resuming work and comparing takes. The default singer uses a synthetic house reference; source-voice conditioning is an explicit permission choice."
lessons: "The documented evaluation highlights the difficulty of aligning sung words: recognition timing is approximate, mismatched syllables can sound rushed, and intelligibility varies by passage. The editor provides timing corrections and warnings, while boundary blends and gain matching address transitions in the mix."
media:
  - type: video
    src: /demos/refrain/full-song-review.mp4
    poster: /demos/refrain/full-song-review-poster.webp
    alt: "The full-song review plays a saved mix while the current replacement phrase advances."
    caption: "A 30-second excerpt from a saved full-song mix, with audio."
  - type: image
    src: /demos/refrain/phrase-editor.webp
    alt: "Refrain phrase editor showing source tracks, timed Twinkle lyrics, and a replacement passage about bubbles in tea."
    caption: "Editing a passage using the repository's licensed Twinkle example."
  - type: image
    src: /demos/refrain/listening-room.webp
    alt: "Listening room with generated vocal and full-song players, take selection, level controls, and WAV export."
    caption: "Compare a saved performance and adjust passage levels."
  - type: image
    src: /demos/refrain/song-setup.webp
    alt: "Whole-song lyric setup showing the original Twinkle phrases and a field for replacement lyrics."
    caption: "Whole-song setup pairs source phrases with a replacement lyric draft."
  - type: image
    src: /demos/refrain/editor-welcome.webp
    alt: "Refrain welcome screen with a control to choose a recording."
    caption: "The local editor starts with a recording import."
---

Refrain is designed for local inference and keeps project audio on the user's machine. Its best-tested case is English lyrics with a clear lead melody; transcription, timing, and vocal quality can vary with the recording. The Twinkle screenshots show a candidate using the synthetic house voice.
