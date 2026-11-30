# Chat Browser portfolio handoff

Chat Browser is a local Django web app that imports ChatGPT conversations into SQLite. It searches the archive by text or meaning. With a local Ollama embedding model, it can find related passages across years of separate chats, both from search and from a transcript’s sidebar. The reader also preserves conversation paths, inline sources, and bookmarks. Both showcased workflows ran against disposable archives.

Use **In development** for the app. The private GitHub repository and its development roadmap were verified on November 30, 2026. A public release, hosted demo, and public write-up remain unverified. Describe the repository as private. Confirm any release history with the owner before using **Unreleased** as a public status. The entry omits the private repository URL and both other optional links.

## Copy into Astro

Use `chat-browser` as the slug. The entry leads with the semantic demo. Use `semantic-search.webp` as the project card image. If the portfolio schema defines a status enum, map `In development` to the corresponding value in that schema. The destination Astro project was outside this workspace.

| Package file | Portfolio destination or use |
| --- | --- |
| `project.md` | `src/content/projects/chat-browser.md` |
| `media/semantic-demo.mp4` | `public/demos/chat-browser/semantic-demo.mp4` · “Watch the 21-second demo” |
| `media/semantic-poster.webp` | `public/demos/chat-browser/semantic-poster.webp` · poster from the semantic recording |
| `media/semantic-search.webp` | `public/demos/chat-browser/semantic-search.webp` · representative card image with cross-year results |
| `media/semantic-related.webp` | `public/demos/chat-browser/semantic-related.webp` · embedding suggestions in a transcript |
| `media/screenshot-01.webp` | `public/demos/chat-browser/screenshot-01.webp` · alternate path and inline source |
| `media/screenshot-02.webp` | `public/demos/chat-browser/screenshot-02.webp` · grouped archive search |
| `media/screenshot-03.webp` | `public/demos/chat-browser/screenshot-03.webp` · upload receipt |
| `media/demo.mp4` | `public/demos/chat-browser/demo.mp4` · branch, source, and bookmark workflow |
| `media/poster.webp` | `public/demos/chat-browser/poster.webp` · video poster from the recorded search results |
| `semantic-demo-export.json` | Keep with the handoff to reproduce the cross-year demo. All four chats are synthetic. |
| `demo-export.json` | Keep with the handoff to reproduce the branch and bookmark demo. All three chats are synthetic. |
| `HANDOFF.md` | Keep as integration and capture notes. |

## Run and reproduce the capture

From the repository root, use the Python 3.14 virtual environment and install `requirements.txt` if needed. This PowerShell session migrates a fresh temporary database and serves the app and index worker on loopback. The temporary settings module hides the Django Debug Toolbar during capture.

```powershell
. ./.venv/Scripts/Activate.ps1
$demoDir = Join-Path $env:TEMP ('chat-browser-demo-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $demoDir | Out-Null
$env:CBROWS_DATABASE_PATH = Join-Path $demoDir 'archive.sqlite3'
@'
from CBD.settings import *

INTERNAL_IPS = []
'@ | Set-Content -LiteralPath (Join-Path $demoDir 'portfolio_capture_settings.py') -Encoding utf8
$env:PYTHONPATH = $demoDir
$env:DJANGO_SETTINGS_MODULE = 'portfolio_capture_settings'
python manage.py migrate --noinput
python manage.py runserver_with_search 127.0.0.1:8766 --noreload
```

The dark-mode media was captured from GitHub `main` at `f67a109`, which includes the archive-search control alignment fix. Open `http://127.0.0.1:8766/chatbrowser/` in a fresh browser profile or context for each capture, then select **Dark mode** in the header. Use a separate temporary database for each fixture so the searches and sidebars reproduce the demonstrated results.

### Semantic search and related conversations

Run a local Ollama server with `all-minilm:latest` installed. The capture used `OLLAMA_HOST=127.0.0.1:11435` and `OLLAMA_NO_CLOUD=1` in the Ollama process, with `CBROWS_OLLAMA_URL=http://127.0.0.1:11435` set before starting Django. If using Ollama’s default loopback port, leave `CBROWS_OLLAMA_URL` unset.

1. Upload `portfolio-showcase/semantic-demo-export.json` and confirm four additions.
2. Open **Search or ask the archive**, then **Search index status**. With **Provider** set to **Ollama**, enter `all-minilm:latest` under **Exact embedding model name**. Leave both prefixes blank. Select **Check embedding capability**, then **Use this profile for on-demand embedding**.
3. Select **Preview missing archive embeddings**, then **Embed missing archive content**. Refresh the index progress until it shows a serving generation and eight of eight eligible messages fully embedded.
4. Search for `keep balcony herbs hydrated while traveling`. Choose **Conversations** as the view and **Literal** as the mode. Under **Filters and ordering**, select **Body** for the search field and **User** for the role. Search and confirm there are no eligible matches. Keep the same query and filters, switch to **Semantic**, and search again. The top three conversations are dated 2023, 2026, and 2024 in relevance order.
5. Follow **Open transcript** under **Basil before a long weekend**, then select **Parsley in a reservoir planter** from the **Similar in embeddings** section. The second transcript is dated May 22, 2026. The sidebar also surfaces a weaker result. Similarity scores indicate how close two vectors are and can surface loose associations.

### Alternate path, source, and bookmark

1. Choose **Upload a ChatGPT export** and upload `portfolio-showcase/demo-export.json`. Capture the receipt after it confirms three additions.
2. From Home, open **Search or ask the archive**. Search for `shallow planter`, with **View** set to **Conversations** and **Mode** set to **Literal**. Capture the grouped results and expand **Show context** under **Balcony herb garden** to see the neighboring user turn.
3. Close the context disclosure and select **Open transcript** under **Balcony herb garden**. The link lands on the shaded-corner reply on **Alternate path 1**. Expand **Sources · Example layout notes** in that reply. The displayed source uses an example domain. For the transcript still, use a 1536 × 960 viewport and scroll to the top after expanding the source.
4. Select **Save message** beneath the assistant reply. Return to **Home**, then open **Balcony herb garden** under **Saved messages** and confirm it reopens the same reply.

Playwright Chromium drove the browser interactions, captured 1440 × 960 semantic stills, and recorded the 1280 × 720 clips with a visible pointer. Browser requests were restricted to the local server. The upload and literal search stills were captured at 1280 × 720 and 1440 × 900 respectively. FFmpeg encoded both clips as H.264 MP4 with fast start and no audio. The semantic clip is 21 seconds and about 1 MB. The branch and bookmark clip is 23 seconds and about 1.4 MB. Each poster comes from its corresponding search workflow.

## Verification and scope

- The semantic capture used a genuine local `all-minilm:latest` embedding run. Browser assertions verified three cross-year results, the 2023 message anchor, and navigation to the 2026 transcript through embedding similarity. The other capture verified the upload receipt, selected alternate path, imported source disclosure, and bookmark reopening.
- Chromium decoded all seven dark-mode WebP files and played and looped both MP4s. Browser checks confirmed the View, Mode, and Search controls align in dark mode. The YAML frontmatter parsed and matched all nine media files. All 45 targeted archive-search, related-conversation, and embedding-integrity tests passed.
- The timing comes from the repository’s `python -m chatbrowser.tests.search_benchmark --size 100000` benchmark on Windows with a disposable synthetic archive. A temporary invocation expanded the literal query `e` to 50 warm repetitions. The median was 11.5 ms and the observed range was 11.3–13.7 ms. The benchmark measures archive retrieval in Python. Browser rendering, model inference, and a comparison with hosted ChatGPT were outside its scope.
- ZIP upload, word and hybrid search, and reading-place behavior are supported by the implementation and tests. See `chatbrowser/tests/test_zip_upload.py`, `chatbrowser/tests/test_archive_search.py`, `chatbrowser/tests/test_reading_places.py`, and `docs/archive_search.md`. The captures used synthetic exports and no ChatGPT sign-in. The semantic workflow used local Ollama. The branch and bookmark workflow required no model connection.
