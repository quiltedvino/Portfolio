# Refrain portfolio handoff

Refrain is a local browser-based lyric replacement editor with a shared command-line pipeline. The repository contains an implemented application and a documented evaluation on a short example. A local demonstration completed preparation and generated a candidate. Public release and repository visibility were not established; treat both as private or unreleased until the owner confirms otherwise. The entry uses a neutral status rather than claiming a release.

## Files and integration

- Copy `project.md` to `src/content/projects/refrain.md`.
- Copy the contents of `media/` to `public/demos/refrain/`. The entry includes `full-song-review.mp4` and `full-song-review-poster.webp`, followed by four Fetch screenshots: `fetch-setup.webp`, `fetch-phrase.webp`, `fetch-listening.webp`, and `fetch-performance.webp`. If your card needs a still image, choose one of these or the video poster.
- Keep this `HANDOFF.md` for integration notes; it is not referenced by the entry. Check the portfolio's content schema and card image conventions, which are not available in this repository.

## How the media was captured

On Windows, the editor was launched with the default projects directory:

```powershell
.\.venv\Scripts\python.exe -m songparody serve --port 7861
```

The video was captured from the requested Fetch project (originally imported as `mean.mp3`), using saved whole-song Take 216. Browser frames from full-song review were assembled into the 2:30–3:00 video, with the matching audio encoded as AAC. A later individual phrase take existed but had not been included in a subsequent whole-song render at video capture time. The poster is a video frame.

The four screenshots were captured from the running Fetch project using the default projects directory on port 7861. They show Initial Setup, the phrase editor, Phrase 11 / Take 220 with all three waveform layers enabled, and Performance mode after its default skip option selected Phrase 12. In the in-app browser, the last screen remained at “Opening microphone”; no performance was recorded. The browser screenshots were converted to WebP using the installed FFmpeg.

## Review and limitations

- Confirm the desired public status, whether the application and repository can be named publicly, and whether any repository, live, or writeup URL should be added. No remote URL was configured in this checkout. No URL has been included.
- The status is not a verified release history. The lessons include the creator’s reported experience that recorded performances sound more natural in their testing and may still need several variations; this is a subjective observation, not a benchmark.
- The video uses a user-selected recording and a saved mix containing recorded performances. Confirm you have the rights and consent needed to put its audio and visible lyrics on a public portfolio. Its rights and public-use permissions were not established from the repository. The screenshots also show lyrics from that project; review their public-use permissions before publishing.
- The video is 30 seconds, 1280×720, H.264 with AAC audio. The review was sampled at approximately seven screenshots per second, so movement is less smooth than a conventional screen recording. It remains understandable muted because the current lyric and playback position appear on screen.
- The Performance mode screenshot shows Phrase 12 while the in-app browser is opening the microphone, rather than a ready-to-record state. Desktop browser inspection was stopped because URL policy enforcement was unavailable for that Windows browser.
