---
title: "Rocksmith Harmony"
description: "Learn how a song fits together while you play Rocksmith. Follow the chords, see where you are in the form, and know what’s coming next."
status: "Local Windows build (0.1.0)"
placeholder: false
featured: false
problem: "Rocksmith’s note highway tells you which note to play next. Following those notes can still leave you wondering what chord you’re playing over, how the verse is built, and when that progression comes back."
solution: "Rocksmith Harmony gives players the kind of cues they might hear from a bandmate in rehearsal. A whole-song map names the sections and previews their chord patterns. While you play, the current chord, the next change, and the upcoming section help you connect the notes on the highway to the song’s form."
features:
  - "Scan the whole-song map to see the order of verses, choruses, solos, and other sections, along with short previews of their chord patterns."
  - "See the pattern in the section you’re playing and the chord that leads into the next section."
  - "Follow the current chord, upcoming change, and position within a recognized blues cycle as the song plays."
  - "Review a saved chord report with the section order, rehearsal notes, and chords by measure."
technologies:
  - "C# and Windows Forms"
  - "Python and PyTorch"
  - "Pretrained BTC chord transcription model"
  - "F# and .NET"
  - "vgmstream"
  - "C++, Win32, and RSMods"
implementation: "A C# desktop app runs a Python analyzer. A read-only F# reader extracts chart and recording data, vgmstream decodes the audio, and the pretrained BTC model supplies chord scores. The analyzer combines those scores with the instrument charts and builds a song map on the same timeline. A Win32 RSMods overlay follows the game clock on the supported September 2022 Windows build of Rocksmith 2014 Remastered."
lessons: "A short cue such as ‘12-bar blues in C’ gives a player a pattern to remember. The measure strip supplies the timing they need while playing. Both views use the same timeline so they stay in step during seeks and practice repeats."
media:
  - type: image
    src: /demos/rocksmith-harmony/blues-overlay-poster.webp
    alt: "The song map at left highlights the Can’t Buy Me Love solo and previews the next chorus. The chord grid at right shows bar 9 of the 12-bar blues."
  - type: video
    src: /demos/rocksmith-harmony/blues-overlay.mp4
    poster: /demos/rocksmith-harmony/blues-overlay-poster.webp
    alt: "The 12-bar grid follows the end of the solo while the song map cues the chorus and highlights it as it begins."
    caption: "Follow the 12-bar blues solo in C through its return to the chorus in the Beatles’ ‘Can’t Buy Me Love’."
---

In *Can’t Buy Me Love*, the map shows the same blues form in earlier verses and in the solo. During the solo, Harmony cues the chorus entrance on C. Once the chorus arrives, the map highlights it and previews the return to 12-bar blues in the next verse. A player can use that sequence to remember where the solo fits and hear how the part they’re playing relates to the progression.

Harmony estimates the chords and key from the charts and recording.
