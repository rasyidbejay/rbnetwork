---
title: Programmatic SEO without tripping Google's spam policy
description: Template pages are not spam by themselves. What Google's scaled content and doorway rules say, and the checks to run before you publish pages at scale.
topic: seo
type: analysis
pubDate: 2026-12-12T05:55:00.000Z
draft: false
cover: /images/articles/programmatic-seo-spam-policy.jpg
coverAlt: Close-up of typewriter typebars in black and white, each one shaped the same.
coverCredit: Dariusz Maksimik on Pexels
summary:
  - Google's spam policies do not mention programmatic SEO. They judge why pages were made and what they give readers, not whether a template or AI produced them.
  - Scaled content abuse, added on 5 March 2024, covers many low-value pages made mainly to manipulate rankings, whether made by automation, people or both.
  - Doorway abuse covers near-identical pages built for similar searches, including city or region pages that funnel visitors to one page.
  - Google's AI optimisation guide says a separate page for every way people might search, made to manipulate rankings or AI answers, breaks the scaled content policy.
  - A workable test is whether each page holds data or help that its sibling pages do not. If it does not, merge it, improve it or keep it out of Search.
sources:
  - title: Spam policies for Google web search (Google Search Central, updated 23 November 2026)
    url: https://developers.google.com/search/docs/essentials/spam-policies
  - title: New ways we're tackling spammy, low-quality content on Search (Google, 5 March 2024)
    url: https://blog.google/products-and-platforms/products/search/google-search-update-march-2024/
  - title: Optimizing your website for generative AI features on Google Search (Google Search Central, updated 2 December 2026)
    url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
  - title: Google Search's guidance on using generative AI content on your website (Google Search Central, updated 1 December 2026)
    url: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
  - title: Creating helpful, reliable, people-first content (Google Search Central, updated 5 October 2026)
    url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
  - title: Block Search indexing with noindex (Google Search Central, updated 10 December 2025)
    url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
faq:
  - question: Is programmatic SEO against Google's rules?
    answer: Not as such. Google's spam policies do not mention it. They target many pages made mainly to manipulate rankings with little value for readers, and pages made to rank for similar searches that lead nowhere useful. A template site that gives each page its own useful data is not what those policies describe.
  - question: Does Google penalise pages written with AI?
    answer: Not for using AI alone. Google's guidance says generating many pages with AI or similar tools without adding value may break its scaled content abuse policy. Since March 2024 the same policy applies when people or a mix of people and automation produce the pages.
  - question: Are separate pages for each city a doorway?
    answer: They can be. Google's doorway abuse policy lists pages targeted at regions or cities that funnel users to one page. A city page with its own address, services, hours or local data serves a reader. A copy with only the town name swapped is the pattern the policy describes.
  - question: Should I create a page for every AI Mode sub-query?
    answer: Google advises against it. Its AI optimisation guide says separate content for every way people might search, made mainly to manipulate rankings or AI responses, violates the scaled content abuse policy. Answer the follow-up questions on one strong page instead.
  - question: How do I keep thin template pages out of Google?
    answer: Use a noindex robots meta tag on pages with nothing useful, such as empty filter or city combinations. Do not also block them in robots.txt, because Google then cannot read the noindex rule and the page may still appear in results.
  - question: How many template pages are too many?
    answer: Google publishes no number. Its AI optimisation guide says a high quantity of pages does not make a site higher quality or more relevant. The question is what each page gives a reader, not how many pages there are.
---

Programmatic SEO means building many pages from one template and a dataset: a page per town, per currency pair, per product. Done well, it serves people searching for exactly that. Done badly, it matches Google's spam policies almost word for word. The short answer is that Google does not ban templates. It acts against pages made at scale mainly to rank, which give little to the person who lands on them.

## What Google's policies say

Google's spam policies page, last updated on 23 November 2026, does not use the phrase "programmatic SEO". Three of its policies are the ones a template site can run into.

- **Scaled content abuse.** Many pages "generated for the primary purpose of manipulating search rankings and not helping users". The policy says this is usually unoriginal content of little value, however it is made. Its examples include scraping feeds or search results, with automated rewording or translation, and pages that contain search keywords but make little sense to a reader.
- **Doorway abuse.** Sites or pages made to rank for specific, similar searches that lead users to pages less useful than the final destination. One example is pages aimed at regions or cities that funnel users to one page. Another is near-identical pages that look more like a list of search results than a clear structure a visitor can browse.
- **Thin affiliation.** Affiliate pages that copy the merchant's descriptions, which the policy says often look like cookie-cutter templates.

Google says sites that break these policies may rank lower or not appear at all.

## Why "made with AI" is not the test

Google added the scaled content abuse policy on 5 March 2024. Its announcement said the older rule was aimed at content generated at scale where automation was clearly involved. The new one applies "whether automation, humans or a combination are involved". So paying writers to fill 2,000 near-identical town pages is no safer than generating them.

Equally, using AI is not a violation by itself. Google's guide on generative AI content, updated on 1 December 2026, says AI tools that "generate many pages without adding value for users" may break the policy. It adds that a human review should cover titles, meta descriptions, structured data and alt text too.

## The newer version: a page for every AI query

AI Mode may run several related searches behind one question, as our [query fan-out explainer](/ai-search/query-fan-out-explained/) sets out, and some advice now suggests a page for each guessed sub-query. Google's AI optimisation guide, updated on 2 December 2026, answers this directly. It says separate content for every variation of how people might search, made mainly to manipulate rankings or AI responses, "violates Google's scaled content abuse spam policy". It adds that a high quantity of pages does not make a site higher quality or more relevant.

<figure class="ph"><img src="/images/articles/programmatic-seo-spam-policy-1.jpg" alt="Rows of numbered post office boxes with matching teal frames." width="1600" height="900" loading="lazy" decoding="async"><figcaption>Photo: Jackie A on Pexels</figcaption></figure>

## Where template pages stay useful (our reading)

Google draws the line by purpose and value, not method. Our reading: a template page is safe when its data is why the reader came. These examples are ours:

- A page per bus route, with its own stops, times and fares.
- A page per product, with specifications, stock and price from your own catalogue.
- A page per branch, with its own address, opening hours, services and photos.

The risky version swaps one word. "Aircon servicing in Shah Alam" and "Aircon servicing in Klang", with the same paragraphs and only the town name changed, fit the doorway description closely.

<figure style="margin:32px 0">
<svg class="rbg" style="display:block;width:100%;max-width:560px;height:auto" viewBox="0 0 560 320" role="img" aria-labelledby="rbg-ps1-title rbg-ps1-desc" xmlns="http://www.w3.org/2000/svg">
<title id="rbg-ps1-title">Three checks for a template page</title>
<desc id="rbg-ps1-desc">Three questions stacked on the left: does the page hold data its sibling pages do not, would a reader finish here without going elsewhere, and would you publish it if search engines did not exist. Yes to all three leads to keeping the page in Search. No to any leads to merging, improving or excluding it.</desc>
<style>
.rbg text { font-family: "Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif; }
.rbg .lab { font-size: 16px; font-weight: 500; fill: var(--ink, #1B1B18); }
.rbg .sub { font-size: 14px; font-weight: 400; fill: var(--ink-muted, #5A5850); }
.rbg .box { fill: none; stroke: var(--ink, #1B1B18); stroke-width: 2; }
.rbg .base { fill: none; stroke: var(--terracotta, #B5562F); stroke-width: 2.5; }
.rbg .arr { fill: none; stroke: var(--ink, #1B1B18); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
</style>
<rect class="box" x="10" y="14" width="330" height="76" rx="10"/>
<text class="lab" x="26" y="46">1. Own data or help?</text>
<text class="sub" x="26" y="70">Something its sibling pages lack</text>
<rect class="box" x="10" y="122" width="330" height="76" rx="10"/>
<text class="lab" x="26" y="154">2. Reader done here?</text>
<text class="sub" x="26" y="178">No need to click on to another page</text>
<rect class="box" x="10" y="230" width="330" height="76" rx="10"/>
<text class="lab" x="26" y="262">3. Worth it without Google?</text>
<text class="sub" x="26" y="286">You would publish it anyway</text>
<path class="arr" d="M175 92 V118 M169 112 L175 120 L181 112"/>
<path class="arr" d="M175 200 V226 M169 220 L175 228 L181 220"/>
<rect class="base" x="380" y="230" width="172" height="76" rx="10"/>
<text class="lab" x="394" y="262">All yes</text>
<text class="sub" x="394" y="286">Keep it in Search</text>
<path class="arr" d="M344 268 H374 M368 262 L376 268 L368 274"/>
<rect class="box" x="380" y="14" width="172" height="76" rx="10"/>
<text class="lab" x="394" y="46">Any no</text>
<text class="sub" x="394" y="70">Merge, fix or noindex</text>
<path class="arr" d="M344 52 H374 M368 46 L376 52 L368 58"/>
</svg>
<figcaption style="margin-top:12px;font-size:12px;line-height:16px;font-weight:500;letter-spacing:0.02em;color:var(--ink-muted)">Figure 1. Our three-question check for a template page, drawn from Google's spam policies and its people-first content guidance. Google does not publish a checklist like this.</figcaption>
</figure>

## Checks before you publish at scale

1. **Compare two sibling pages.** If only the keyword and a name differ, the second page adds nothing.
2. **Keep empty combinations out.** A town with no branches, or a filter with no results, should carry a noindex robots meta tag. Do not also block it in robots.txt, or Google cannot read the rule.
3. **Review the generated metadata.** Template titles and descriptions show in results, and Google's AI content guide says the review covers them.
4. **Start with a sample.** Publish a small batch and watch Search Console's page indexing report. In our reading, many unindexed pages suggest Google sees little value in them.
5. **Translate for readers, not page counts.** We write each rbnetwork article in English and Malay by hand. The policy names automated translation used to churn out low-value pages, which is a different thing.

Google's people-first guidance asks whether you use "extensive automation to produce content on many topics", a fair question for any template. For how a spam update shows in the data, see [our September 2026 spam update analysis](/seo/google-september-2026-spam-update/).

## What we do not know

Google publishes no threshold: no page count and no share of repeated text that triggers action. We found no Google statement specific to Malaysia or Malay-language sites; the policies apply to every site. rbnetwork does not run programmatic pages, so the checks above come from Google's documents, not from our own tests. We also had no keyword data for this piece.
