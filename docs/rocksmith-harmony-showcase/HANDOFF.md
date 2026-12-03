# Rocksmith Harmony portfolio handoff

Rocksmith Harmony helps players connect the notes on Rocksmith’s highway to the chord they are playing over, the pattern in the current section, and the shape of the whole song. The overlay follows a registered timeline during play on the supported September 2022 Windows build of Rocksmith 2014 Remastered. The project is available as a local **0.1.0** portable Windows build.

## Copy into Astro

Use `rocksmith-harmony` as the project slug. Keep the entry's `/demos/rocksmith-harmony/` paths when copying the media. Use `blues-overlay-poster.webp` as the project-card image and the poster for the lead video. The entry puts that still and the clip first so the chord map is visible before playback.

| Package file | Portfolio destination | Use |
| --- | --- | --- |
| `project.md` | `src/content/projects/rocksmith-harmony.md` | Project entry with the requested frontmatter |
| `media/blues-overlay-poster.webp` | `public/demos/rocksmith-harmony/blues-overlay-poster.webp` | Project card, first image, and gameplay poster |
| `media/blues-overlay.mp4` | `public/demos/rocksmith-harmony/blues-overlay.mp4` | Lead 10-second gameplay clip with Rocksmith audio |
| `media/screenshot-01.webp` | `public/demos/rocksmith-harmony/screenshot-01.webp` | Optional desktop queue image |
| `media/screenshot-02.webp` | `public/demos/rocksmith-harmony/screenshot-02.webp` | Optional image of the generated blues report |
| `media/demo.mp4` | `public/demos/rocksmith-harmony/demo.mp4` | Optional silent batch-to-report recording |
| `media/poster.webp` | `public/demos/rocksmith-harmony/poster.webp` | Poster for the optional desktop video |
| `HANDOFF.md` | Keep with this package | Capture notes and integration reference |

The gameplay video is a 10-second, 1.62 MB H.264 MP4 at 1280 × 720 with stereo AAC game audio. Its 1824 × 1026 WebP poster comes from the same take and shows bar 9 of the solo. If the site starts videos muted, viewers can use the gameplay clip's controls to hear it. The optional desktop video is a 17.5-second, 381 KB H.264 MP4 at 1280 × 720 with waits trimmed. The entry follows the supplied field names and types. If the site's status field uses an enum, map `Local Windows build (0.1.0)` to the corresponding value in that schema.

## What was captured and verified

The desktop video came from a staged ZIP that matched `stage/SHA256.json` at the time of capture. The desktop screenshot came from a later staged ZIP with the new title-bar icon. Both captures used fresh extractions with the bundled runtime and an isolated cache and settings directory. The repo's `tests/fixtures/seed_form_evidence.py` supplied controlled chart notes and audio chord scores. The portable GUI generated complete hybrid reports for the blues, inversions, and chord-loop fixtures. **Open report** opened the generated blues report in the Windows text editor. The report showed C major, the 8-, 12-, and 16-bar cycles, verse and chorus spans, a recurring loop, and the measure table.

FFmpeg recorded the native WinForms window and the generated report in a separate text-editor window. The report capture is cropped to its text. The synthetic fixture packages and cache paths contain sample data only. The fixture run exercises cached-evidence fusion, form detection, and report generation. Repository documentation and implementation support the normal extraction and model inference claims. Those paths were outside the desktop capture session.

The lead clip was recorded at normal speed in Learn a Song. The installed overlay matched the staged DLL and loaded the registered timeline. The redesigned layout puts the song map and section cues on the left and the live chord grid on the right. The clip follows the end of the blues solo into Chorus 2, where the map changes its active section and cues Verse 4. OBS captured the game window and Rocksmith’s own audio. The footage uses a small crop, masks karaoke text, and keeps the game audio with a level adjustment and brief fades at the trim points. [OBS application audio capture guide](https://obsproject.com/kb/application-audio-capture-guide/)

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
- The registered package for the Beatles' “Can't Buy Me Love (No Bass)” has a verified 12-bar solo from 76.148 to 92.956 song seconds. To reproduce the clip, enter Learn a Song, select that registered package, and play at normal speed. F8 toggles the Harmony display. Capture roughly 1:25 to 1:35 with application audio enabled. Look for the solo marked on the song map and the moving bar counter, then check that Chorus 2 becomes active. The clip contains third-party gameplay and song audio for the portfolio owner's review.
- The copy describes documented product behavior and makes no claims about the author's role, adoption, benchmark performance, or public release. Confirm an approved public URL before adding one.
