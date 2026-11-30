---
title: "Chat Browser"
description: "A local archive for searching years of ChatGPT conversations by exact phrase or by meaning."
status: "In development"
placeholder: false
featured: true
problem: "A useful reply can be buried years back, and the words you remember may differ from the ones you used. Related ideas can be spread across separate conversations."
solution: "Chat Browser imports ChatGPT exports into a SQLite archive on your computer. Text searches run against the local archive, and optional passage embeddings surface related ideas across independent chats. Each match links back to the original exchange."
features:
  - "Search text fragments or words locally without a model connection. Filter by date or speaker and group matches by conversation."
  - "Embed passages with a local Ollama model and search by meaning, or combine word and semantic matches in hybrid search."
  - "Jump from a transcript to similar conversations based on passage embeddings, including chats with no explicit link."
  - "Import ChatGPT account ZIPs with bundled attachments or conversations JSON files and review a receipt for each upload."
  - "Open results on the matching conversation path, inspect imported inline sources, and save searches or bookmark passages for later."
technologies:
  - "Python"
  - "Django"
  - "SQLite with FTS5"
  - "Ollama and NumPy"
  - "Django templates, CSS, and JavaScript"
implementation: "Django stores the original export, normalized messages, and a conversation graph in SQLite. Literal search reads current archive rows and word search uses FTS5. A background worker prepares passage vectors on request. The app stores them in SQLite and uses cosine similarity to rank passages by how closely they match the query embedding. Results link to the original message and recover its conversation path."
lessons: "Keeping text search independent of the embedding model makes the archive searchable as soon as chats are imported. Semantic matches are easier to assess when each result shows the matched passage and opens its original context. A link to an alternate reply also needs to recover the path through the conversation."
media:
  - type: image
    src: /demos/chat-browser/semantic-search.webp
    alt: "Semantic search for keeping balcony herbs hydrated while traveling, with differently worded matches from 2023, 2026, and 2024."
    caption: "One query finds three conversations about keeping plants watered while away, across a synthetic archive spanning 2023 to 2026."
  - type: video
    src: /demos/chat-browser/semantic-demo.mp4
    poster: /demos/chat-browser/semantic-poster.webp
    alt: "Literal search returns no matches. Switching the same query to Semantic finds related chats, and opening the 2023 result leads to a related 2026 conversation."
    caption: "Search by meaning, open the original passage, and follow a related conversation from the transcript sidebar."
  - type: image
    src: /demos/chat-browser/semantic-related.webp
    alt: "A 2023 basil transcript with a sidebar linking to a parsley conversation ranked by embedding similarity."
    caption: "The reader can surface related chats based on their content, even when there is no explicit link between them."
  - type: image
    src: /demos/chat-browser/screenshot-01.webp
    alt: "Balcony herb garden transcript with the alternate reply selected and its inline source list expanded."
    caption: "The reader marks the selected path and shows imported sources alongside the reply."
  - type: image
    src: /demos/chat-browser/screenshot-02.webp
    alt: "Archive search for shallow planter with matching passages grouped under two conversation titles."
    caption: "Literal search highlights matching text and links each passage to its transcript."
  - type: image
    src: /demos/chat-browser/screenshot-03.webp
    alt: "Upload receipt confirming that three synthetic conversations were added and listing links to each chat."
    caption: "The upload receipt records the outcome and links to the imported chats."
  - type: video
    src: /demos/chat-browser/demo.mp4
    poster: /demos/chat-browser/poster.webp
    alt: "A search for shallow planter opens an alternate reply, expands its source list, and bookmarks the reply for reopening from Home."
    caption: "Find a passage, inspect its source, and reopen it from Saved messages."
---

In the semantic demo, the query “keep balcony herbs hydrated while traveling” has no literal match. With local Ollama embeddings, it finds discussions about basil drying out over a long weekend, a reservoir planter for parsley, and wick watering for mint. Both demos use synthetic conversations.

In a local benchmark with 100,000 synthetic messages, a one-character literal search took 11.4 ms at the 95th percentile over five warm queries. The benchmark timed archive retrieval in Python and excludes browser rendering and model inference.
