---
title: "Rocksmith Harmony"
description: "A Windows companion that turns supported Rocksmith song packages into chord reports and shows the progression during play."
status: "Local Windows build (0.1.0)"
placeholder: false
featured: false
problem: "Rocksmith charts show what to play on a selected instrument. A player who wants to follow the accompaniment also needs to know the current chord, where it changes, and how it fits into the song."
solution: "Rocksmith Harmony estimates chords before play using the instrument charts and full recording in a supported song package. Players can read the saved progression as a text report or register a complete timeline for the in-game overlay."
features:
  - "Queue supported single-song PC DLC or custom DLC packages from files or folders and generate a report for each song."
  - "Review chords by measure, estimated key, and recognized patterns such as blues cycles and recurring chord loops."
  - "Adjust the chart weight and regenerate results from cached chart and audio evidence."
  - "On the supported September 2022 Windows build of Rocksmith 2014 Remastered, see the current chord, next distinct chord, and nearby measures in a game-synced overlay."
technologies:
  - "C# and Windows Forms"
  - "Python and PyTorch"
  - "Pretrained BTC chord transcription model"
  - "F# and .NET"
  - "vgmstream"
  - "C++, Win32, and RSMods"
implementation: "A C# desktop app runs a Python analyzer. A read-only F# reader extracts chart and recording data, vgmstream decodes the audio, and the pretrained BTC model supplies chord scores. The analyzer aligns the chart and audio evidence on the song clock and saves a versioned JSON timeline. The Win32 RSMods overlay reads verified timelines and selects what to display using the game's playback position."
lessons: "An instrument chart can have gaps during rests and give an incomplete picture of the accompaniment. Combining chart and recording evidence helps cover those gaps. Caching those inputs separately lets players adjust their relative weight without extracting or transcribing again. Using the game's clock lets the overlay follow seeks and practice loops."
media:
  - type: image
    src: /demos/rocksmith-harmony/screenshot-01.webp
    alt: "Rocksmith Harmony's desktop window with its title-bar icon and three synthetic song packages marked Generated."
    caption: "The updated portable Windows app after generating three sample reports."
  - type: image
    src: /demos/rocksmith-harmony/screenshot-02.webp
    alt: "The generated blues report lists C major, detected blues cycles, verse and chorus times, and chords by measure."
    caption: "A saved text report from the synthetic blues sample."
  - type: video
    src: /demos/rocksmith-harmony/demo.mp4
    poster: /demos/rocksmith-harmony/poster.webp
    alt: "The desktop app generates reports for three queued samples, then opens a blues report and scrolls to the chord-by-measure table."
    caption: "Desktop workflow using synthetic chart notes and cached sample chord scores."
  - type: video
    src: /demos/rocksmith-harmony/blues-overlay.mp4
    poster: /demos/rocksmith-harmony/blues-overlay-poster.webp
    alt: "Harmony’s song map highlights the solo and cues the next chorus above two rows of six measures. A moving marker tracks the active chord during Rocksmith gameplay."
    caption: "The updated Harmony overlay follows the 12-bar blues solo in the Beatles’ ‘Can’t Buy Me Love’, with in-game audio."
---

The desktop demo uses repository test fixtures with synthetic chart notes and chord scores. The app generates the reports from those cached inputs. Normal analysis reads and transcribes the recording in a supported package. The chord labels and key are estimates.
