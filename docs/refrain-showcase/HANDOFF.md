# Refrain portfolio handoff

Refrain is a local browser-based lyric replacement editor with a shared command-line pipeline. The repository contains an implemented application and a documented evaluation on a short example. A local demonstration completed preparation and generated a candidate. Public release and repository visibility were not established; treat both as private or unreleased until the owner confirms otherwise. The entry uses a neutral status rather than claiming a release.

## Files and integration

- Copy `project.md` to `src/content/projects/refrain.md`.
- Copy the contents of `media/` to `public/demos/refrain/`. The entry includes `full-song-review.mp4` and `full-song-review-poster.webp`, followed by six WebP screenshots. If your card uses the first media item and requires an image, use `phrase-editor.webp` for the card.
- Keep this `HANDOFF.md` for integration notes; it is not referenced by the entry. Check the portfolio's content schema and card image conventions, which are not available in this repository.

## How the media was captured

On Windows, the installed checkout was launched on port 7861 with an isolated temporary projects directory:

```powershell
$env:SONGPARODY_PROJECTS = Join-Path $env:TEMP 'refrain-portfolio-showcase'
.\.venv\Scripts\python.exe -m songparody serve --port 7861
```

In another PowerShell session with the same environment variable, `.\.venv\Scripts\python.exe scripts\demo.py` prepared the included Twinkle fixture and generated the example candidate. The local editor was opened at `http://127.0.0.1:7861/`, and browser screenshots were captured of the welcome screen, phrase editor, listening room, and initial setup. The captured JPEGs were converted to WebP using the installed FFmpeg. Separately, the requested `mean.mp3` project was opened in full-song review on its latest saved whole-song take (Take 216). Browser frames captured during playback were assembled into the 2:30–3:00 video; the matching 30 seconds from the saved mix were encoded as AAC audio. The poster is a frame from the video. The updated recording replaces the earlier Take 188 capture. A later individual phrase take was present but had not been included in a subsequent whole-song render at capture time. The matched-passages and Performance mode screenshots were captured with a temporary Twinkle song plan; no microphone recording was made for those screenshots. The sample source and first three replacement lines are documented in `examples/twinkle/README.md`; the fourth line was written for the matched-song screenshot. The source recording and fixture additions have CC0/public-domain provenance described there. The Twinkle screenshots used only the isolated demo project.

## Review and limitations

- Confirm the desired public status, whether the application and repository can be named publicly, and whether any repository, live, or writeup URL should be added. No remote URL was configured in this checkout. No URL has been included.
- The status is not a verified release history. The lessons include the creator’s reported experience that recorded performances sound more natural in their testing and may still need several variations; this is a subjective observation, not a benchmark.
- The video uses a user-selected recording and a saved mix containing recorded performances. Confirm you have the rights and consent needed to put its audio and visible lyrics on a public portfolio. Its rights and public-use permissions were not established from the repository. Keep the video private until that review is complete; the Twinkle screenshots have separate documented provenance.
- The video is 30 seconds, 1280×720, H.264 with AAC audio. The review was sampled at approximately seven screenshots per second, so movement is less smooth than a conventional screen recording. It remains understandable muted because the current lyric and playback position appear on screen.
- The original four screenshots were captured at 941×848; the two newer workflow screenshots use a wider viewport.
