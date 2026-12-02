---
title: "Refrain"
description: "A local lyric editor for rewriting a song, recording performances phrase by phrase, and refining the final mix."
status: "Functional local application; release status unverified"
placeholder: false
featured: false
problem: "Changing lyrics in a recording while retaining its accompaniment, melody, and phrasing requires coordinating transcription, vocal generation, and audio mixing."
solution: "Refrain separates and transcribes a recording, matches a lyric rewrite to phrases, and helps the user sing, process, compare, and refine replacement performances against the original accompaniment."
features:
  - "Import WAV, MP3, or FLAC recordings, review the transcription, and match a whole-song lyric rewrite to timed phrases."
  - "Edit individual phrases and choose AI-generated vocals or a recorded user performance."
  - "Rehearse and record phrase by phrase in Performance mode, with a reference cue, count-in, waveform, and beat and word-start markers where available."
  - "Return to phrases marked for a new recording, or skip phrases that already have a saved performance."
  - "Compare saved performances and processing stages, use blind take comparison, generate variations, and clean up unwanted takes."
  - "Move or silence selected generated vocal audio in a waveform editor; each edit saves a new take."
  - "Review the full mix with lyrics, flag phrases for regeneration or a new recording, and export a 44.1 kHz stereo, 24-bit PCM WAV."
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
lessons: "Sung-word timing and naturalness remain difficult: recognition is approximate, syllable mismatches can sound rushed, and outputs vary by passage and seed. In the creator’s testing, a recorded performance produced more natural-sounding results than direct AI singing, though even a good recording could require several processed variations. The workflow supports repeated listening, targeted retakes, and manual timing edits."
media:
  - type: video
    src: /demos/refrain/full-song-review.mp4
    poster: /demos/refrain/full-song-review-poster.webp
    alt: "The full-song review plays a saved mix while the current replacement phrase advances."
    caption: "A 30-second excerpt from a saved full-song mix, with audio."
  - type: image
    src: /demos/refrain/matched-passages.webp
    alt: "Matched Twinkle phrases with a replacement lyric beside each original line."
    caption: "Match a whole-song rewrite, then review the proposed phrase boundaries and lyrics."
  - type: image
    src: /demos/refrain/performance-mode.webp
    alt: "Performance mode setup showing a vocal waveform, count-in, and headphone cue options."
    caption: "A guided session helps record a song one phrase at a time."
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

A user imports a recording, copies and edits the transcription in Initial Setup, and matches the rewrite to timed phrases. The phrase editor lets them refine a single line, join adjacent lines, choose a vocal method, and audition a result. AI-sung vocals are available, but the creator's experience favors recording the new words for a more natural result.

Performance mode extends that recording workflow across a song. The singer can listen to a reference, follow a waveform and available timing markers, redo a take, and move to the next phrase while processing continues. After review, phrases marked for a new recording can be selected for another pass.

The Listening room brings the iteration together: compare performances and processing stages, select a take for the mix, generate variations, remove unwanted versions, or shift or silence a selected piece of generated vocal. Full-song review plays the assembled mix alongside the lyrics and lets the listener mark phrases for regeneration or a new performance.

Inference and project audio remain local. English lyrics with a clear lead melody are the best-tested case; transcription, timing, and vocal quality vary with the recording. The Twinkle screenshots use the synthetic house voice where a generated candidate is shown.
