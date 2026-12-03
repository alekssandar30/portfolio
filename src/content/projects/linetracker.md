---
title: "LineTracker & TREQ"
subtitle: "Industrial operations platform"
industry: "Industrial / Construction Software"
visibility: "public"
featured: true
summary: "Operations platform for Zaunergroup, an Austrian industrial plant construction group, used by about 1,000 employees across Europe: office staff on the web app, field crews on the mobile app. TREQ is its modernization."
role: "Full-stack software engineer"
client: "Zaunergroup"
location: "Austria"
startYear: 2022
period: "Feb 2022 – present"
technologies:
  - C#
  - .NET
  - EF Core
  - SQL Server
  - Angular
  - React
  - TanStack
  - AG Grid
  - Azure Blob Storage
  - Entra ID
  - Firebase
  - Semantic Kernel
responsibilities:
  - "Owned the backend of the offline-capable field app end to end: API design, delta and paged sync for large projects, idempotent offline writes and push notifications"
  - "Built the vendor portal end to end: identity model, row-level tenant isolation, delivery-review state machine, Angular and React UIs"
  - Built a grid platform that moved 35 screens over without rewriting their metadata, and wrote the ADRs for the Angular-to-React re-platform
  - "TREQ, the platform's modernization: rewrote the Angular frontend as a React + TanStack app, with new modules and performance work throughout"
  - "Optimized the backend for TREQ: repository queries, indexes and data loading"
  - Migrated all stored files from the server disk to Azure Blob Storage as the platform moved from on-premise to Azure
  - Built in-app AI agents with .NET Semantic Kernel and tool calling, plus a chatbot for selected modules
outcomes:
  - Used by about 1,000 Zaunergroup employees across Europe, in the office and on site
  - "Vendor portal: suppliers submit deliveries and EN 10204 material certificates directly, reviewed per position by Zaunergroup staff"
  - Field crews log welds, photos and inspections offline against a sync API
  - File storage on Azure Blob Storage, so it scales with usage
---

An industrial plant construction project produces a relentless paper trail: thousands of deliveries with line items and material certificates, welds that each need documented non-destructive testing, isometric drawings that get revised, printed, annotated and scanned back. LineTracker is Zaunergroup's system of record for all of it, from the moment material arrives on site to the moment a system is handed over. About 1,000 Zaunergroup employees across Europe use it: office staff on the web app and field crews on the mobile app.

I have been working on it since February 2022, across the .NET backend, the Angular application in production, and TREQ, the platform's modernization.

## Where I own the design

**The field app backend.** Site crews log welds, photos, comments and inspections in places with no signal, so the mobile app works offline and syncs when it can. The app itself is React Native, built by an external team; the entire backend side is mine, from API design onward. Delta sync is keyed on a per-row updated watermark with covering indexes, so a device only pulls what changed since its last visit, and paged sync handles large projects. Client-generated ids let rows created offline upsert idempotently instead of duplicating, and batch endpoints carry photos and comments. Push notifications go through Firebase, with token de-duplication and pruning of dead devices. The bug I am most glad to have caught: parallel photo saves sharing one DbContext, fixed by giving each task its own dependency-injection scope.

**The vendor portal.** External suppliers log into a vendor-scoped view, submit deliveries against orders and upload material certificates, which Zaunergroup staff review. The identity model is a tenant-wide vendor company over per-project vendor rows, with users assigned at the company level. A vendor context is resolved once per request and applied to every query, which gives row-level tenant isolation; ids outside the caller's set return 404 rather than 403, so nothing leaks about what exists. Delivery notes run through a small state machine, draft to pending approval to approved or rejected, with a separate open state for internal deliveries so certificates can be attached later without ever pulling received goods out of stock. Review happens per position, so a note can be partially approved, and an over-delivery guard checks each submission against ordered minus already-approved quantities. I built both frontends: the Angular one in production and the React redesign.

**The grid platform.** Thirty-five screens sat on a legacy table component with its own column configuration format. I wrote the AG Grid wrapper that maps that configuration onto AG Grid column definitions, so screens moved over without rewriting their metadata: typed cell editors with async dropdown sources, fill handle, undo and redo, master/detail rows, dirty-entry tracking that flows up into application state so saves stay in one place, and per-user persisted layouts. The new weld log sits on top of it: drag an isometric material part onto a weld's connection cell, diameter and wall thickness derived from the two connected parts unless overridden, welding procedures filtered to what is valid for the joint, and NDT results joined in as dynamic columns per enabled test method.

## TREQ, the modernization

TREQ rewrites the Angular frontend as a React + TanStack app, with new modules and performance work throughout. The re-platform runs under rules I wrote down as ADRs: the Angular app stays live and is the behavioral oracle, the bar is functional rather than visual parity, and improvements outside a module's agreed delta list wait their turn. On the backend I optimized for TREQ where it mattered: repository queries, indexes and data loading.

## Moving to Azure

As the SQL Server database and file uploads grew, the platform moved from on-premise to Azure. I migrated all stored files from the server disk to Azure Blob Storage, so storage now scales with usage instead of with the size of one server's disk.

## In-app AI agents

I built in-app AI agents with .NET Semantic Kernel and tool calling, running on Gemini 2.5 Flash, Claude Haiku and a client-hosted LLM: agents that work on tables and exports, plus a chatbot for selected modules.

## Other work

- The PCF isometric parser and other Excel and print generators.
- The equipment, install-work-package, P&ID and issue-and-comment and other modules, backend to UI.
- The coordinate-system rework in the shared PDF annotator.
- EF Core date-time converters.
- Internal project-based authorization.

## The constraints

Auditability is the point, not a feature: every review, approval and rejection carries who and when. The schema has grown steadily since 2022 without breaking production, and every endpoint is checked by an architecture test for the project-role attribute, which resolves the project from the route, body or query.
