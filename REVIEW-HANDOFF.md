# Jyotirlinga pilot review handoff

This pilot presents twelve English retellings of Jyotirlinga traditions. Temple pages separate source-based retellings, variants, history and regional claims. Somnath is the example page for the original text, religious observances and dated history.

## What the editorial pass checked

The [verification report](content/verification-report.md) maps episode claims to chapter and verse in the linked Shastri translation and documents the cross-checks, competing-location sources and link tests. The Somnath follow-up checked each story beat against the rendering and compared the two Devanagari excerpts and IAST with the pinned Sanskrit Wikisource transcription. That is an editorial check. Names and dates for the festival, temple anniversary and history sections came from the sources listed with those sections.

## Pending verification

- Sanskrit specialist review for all twelve temples, including text, glosses and verse alignment.
- Local verification across all twelve, including contested shrine claims and observances.
- Alignment of the Wikisource transcription with a named Sanskrit print edition.
- Copyright and reuse questions in the [permissions log](content/permissions.md).
- Shrine-specific parallels for Bhimashankar, Vaidyanath and Grishneshwar. The Avanti list alone establishes shared names.
- Live reader access to links marked blocked or pending, and reader testing.

## Questions for the reviewer

1. Do the summary and episodes stay within the claims of the cited text?
2. Which Sanskrit edition should be cited, and do numbers or readings differ from the references used here?
3. Do the Devanagari, IAST and glosses in Somnath accurately preserve the selected readings?
4. Are variants and place claims attributed with enough precision? Please flag unresolved claims and distinguish textual comments from local or historical evidence.
5. Should the Assam (Pamohi) identification be included, and on what source?

Use the [review bundle](reviewer-packet/review-bundle.md), [checklist](reviewer-packet/checklist.md) and [sign-off form](reviewer-packet/sign-off-template.md). The owner handles contact and scope. All reviews remain pending.

## Run locally

Use Node.js 24. From the repository root, run:

```sh
npm ci
npm run build
npm exec astro preview
```

Open the address printed by Astro. To regenerate the bundle, run `npm run bundle`. To repeat the network check separately, run `node scripts/check-links.mjs`.
