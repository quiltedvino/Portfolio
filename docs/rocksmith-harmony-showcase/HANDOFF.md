# Rocksmith Harmony portfolio handoff

Rocksmith Harmony is a local Windows companion for supported single-song PC Rocksmith DLC and custom DLC. Its desktop app generates chord reports from instrument charts and the full recording. The optional overlay displays a registered chord timeline during playback on the supported September 2022 Windows build of Rocksmith 2014 Remastered. The files here document the staged **0.1.0** portable build.

## Copy into Astro

Use `rocksmith-harmony` as the project slug. Keep the entry's `/demos/rocksmith-harmony/` paths when copying the media.

| Package file | Portfolio destination | Use |
| --- | --- | --- |
| `project.md` | `src/content/projects/rocksmith-harmony.md` | Project entry with the requested frontmatter |
| `media/screenshot-01.webp` | `public/demos/rocksmith-harmony/screenshot-01.webp` | Project card and first gallery image. Shows the completed desktop queue. |
| `media/screenshot-02.webp` | `public/demos/rocksmith-harmony/screenshot-02.webp` | Gallery image. Shows the generated blues report. |
| `media/demo.mp4` | `public/demos/rocksmith-harmony/demo.mp4` | Silent batch-to-report recording |
| `media/poster.webp` | `public/demos/rocksmith-harmony/poster.webp` | Poster frame from the desktop video |
| `media/blues-overlay.mp4` | `public/demos/rocksmith-harmony/blues-overlay.mp4` | 10-second gameplay clip with Rocksmith audio |
| `media/blues-overlay-poster.webp` | `public/demos/rocksmith-harmony/blues-overlay-poster.webp` | Updated song map with the solo highlighted and bar 9 of 12 active |
| `HANDOFF.md` | Keep with this package | Capture notes and integration reference |

The desktop video is a 17.5-second, 381 KB H.264 MP4 at 1280 × 720. It uses window-only footage with waits trimmed and has no audio track. The gameplay video is a 10-second, 1.80 MB H.264 MP4 at 1280 × 720 with stereo AAC game audio. If the site starts videos muted, viewers can use the gameplay clip's controls to hear it. The entry follows the supplied field names and types. If the site's status field uses an enum, map `Local Windows build (0.1.0)` to the corresponding value in that schema.

## What was captured and verified

The desktop video came from a staged ZIP that matched `stage/SHA256.json` at the time of capture. The card screenshot was refreshed from a later staged ZIP with the new title-bar icon. Both captures used fresh extractions with the bundled runtime and an isolated cache and settings directory. The repo's `tests/fixtures/seed_form_evidence.py` supplied controlled chart notes and audio chord scores. The portable GUI generated complete hybrid reports for the blues, inversions, and chord-loop fixtures. **Open report** opened the generated blues report in the Windows text editor. The report showed C major, the 8-, 12-, and 16-bar cycles, verse and chorus spans, a recurring loop, and the measure table.

The card image shows the native WinForms window. FFmpeg recorded the app and the same generated report in a separate text-editor window. The report capture is cropped to its text. The synthetic fixture packages and cache paths contain sample data only. The fixture run exercises cached-evidence fusion, form detection, and report generation. Repository documentation and implementation support the normal extraction and model inference claims. Those paths were outside the desktop capture session.

The refreshed gameplay clip was recorded at normal speed in Learn a Song with the updated Harmony overlay. The installed overlay matched the staged DLL, and the game loaded the registered timeline. The clip uses the same song passage as the earlier take and shows the song map, the active solo, the next chorus cue, and the 12-bar grid advancing from bar 2 to bar 9. The window capture included Rocksmith's audio and used no global desktop or microphone feeds. The clip is cropped around the chord HUD and note highway. Karaoke text was masked, and the game audio was raised in level with short fades at the trim points. [OBS application audio capture guide](https://obsproject.com/kb/application-audio-capture-guide/)

The frontmatter and asset paths were validated against the package. All four WebP images opened, and both MP4 videos ran to completion in FFplay. The gameplay file has 10.000 seconds of video and non-silent stereo audio.

## Reproduce the desktop demo

Open a fresh PowerShell in the source checkout on x64 Windows. Use a new directory for each run because the seed script creates its sample packages exclusively. These commands use the staged ZIP and do not require a Rocksmith installation.

```powershell
$demo = Join-Path $PWD.Path '.local\portfolio-capture-repro'
Expand-Archive -LiteralPath 'stage\Rocksmith-Harmony-Windows-x64.zip' -DestinationPath $demo
$app = Join-Path $demo 'Rocksmith Harmony'
$runtime = Join-Path $app 'runtime'
$samples = Join-Path $demo 'Samples'
New-Item -ItemType Directory -Path $samples | Out-Null

$env:HARMONY_CACHE = Join-Path $demo 'Cache'
$env:HARMONY_USER_DATA = Join-Path $demo 'Profile'
$env:HARMONY_READER = Join-Path $runtime 'reader\Reader.exe'
$env:HARMONY_VGMSTREAM = Join-Path $runtime 'vgmstream\vgmstream-cli.exe'
$env:HARMONY_AUDIO_PYTHON = Join-Path $runtime 'python\python.exe'
$env:HARMONY_BTC_CHECKPOINT = Join-Path $runtime 'models\btc_model_large_voca.pt'
$env:PYTHONPATH = $PWD.Path
& $env:HARMONY_AUDIO_PYTHON 'tests\fixtures\seed_form_evidence.py' $env:HARMONY_CACHE $samples
if ($LASTEXITCODE -ne 0) { throw 'Synthetic evidence setup failed.' }
Remove-Item Env:PYTHONPATH

Start-Process -FilePath (Join-Path $app 'Rocksmith Harmony.exe') -WorkingDirectory $app
```

1. Choose **Add files…** and select `blues-fixture_p.psarc`, `inversions-fixture_p.psarc`, and `loop-fixture_p.psarc` from `$samples`.
2. Leave **Register complete songs for the in-game overlay** unchecked. Keep chart weight at 53% and click **Generate harmony**. Confirm that the rows show **Generated** and the batch reports zero packages needing attention.
3. Select the blues fixture and choose **Open report**. Capture the summary and then scroll to **Measures (song seconds)**. Use window-only recording with audio disabled. Start after the file picker closes and crop the report viewer to the generated text.

## Release status and media limits

- The repository documents the portable build as a personal bundle. Treat it as private for portfolio purposes unless the owner confirms a public repository or release. Public availability could not be verified. The entry omits repository, live, and write-up URLs.
- The registered package for the Beatles' “Can't Buy Me Love (No Bass)” has a verified 12-bar solo from 76.148 to 92.956 song seconds. To reproduce the clip, enter Learn a Song, select that registered package, and play at normal speed. F8 toggles the Harmony display. Capture roughly 1:18 to 1:28 with application audio enabled, then check for the highlighted solo on the song map, the next chorus cue, and the advancing bar counter across two rows of six measures. The clip contains third-party gameplay and song audio for the portfolio owner's review.
- The copy describes documented product behavior and makes no claims about the author's role, adoption, benchmark performance, or public release. Confirm an approved public URL before adding one.
