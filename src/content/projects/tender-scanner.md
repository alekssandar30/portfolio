---
title: "TenderScanner"
subtitle: "AI procurement intelligence platform"
industry: "Procurement Technology / AI"
visibility: "public"
featured: false
summary: "A tender-intelligence SaaS by mBIT Solutions: scrapers ingest public tenders in Serbia and Bosnia and Herzegovina, and an AI pipeline summarizes, embeds and scores each against company profiles for a go/no-go recommendation."
role: "Engineer, mBIT Solutions"
client: "mBIT Solutions"
technologies:
  - React
  - TypeScript
  - Node.js
  - PostgreSQL
  - LLM APIs (Gemini)
responsibilities:
  - Product, frontend, backend, data platform and AI pipeline
  - Scrapers ingesting newly published tenders from the Serbian and Bosnian procurement portals into PostgreSQL
  - "AI pipeline: Gemini summaries, embeddings and a weighted fit score per tender and company profile"
outcomes:
  - "Deployed and operational: scrapers and AI analysis run on every newly published tender"
  - First client conversations underway while development continues
links:
  website: "https://tender-scan.com/"
---

Companies bidding on public tenders in Serbia and Bosnia and Herzegovina track them the hard way: fragmented procurement portals, manual checking, and a real cost to missing the one tender that fits. TenderScanner is mBIT Solutions' answer to that: a tender-intelligence SaaS that does the tracking and the first read for them.

The pipeline works end to end in production. Scrapers pull newly published notices from both national portals into PostgreSQL once a day. Each new tender then passes through a Gemini Flash step that writes a Serbian-language summary and suggested bidder questions, gets embedded, and is scored against every registered company profile with a weighted fit score across industry, CPV codes, keywords, regions and value range. The dashboard turns that into a go/no-go recommendation with the supporting detail, plus favorites with change tracking.

The stack is a React and TypeScript frontend on a Node.js backend with PostgreSQL and a job queue underneath, calling LLM APIs for the analysis. It is live, with the first interested clients and a feature roadmap ahead.
