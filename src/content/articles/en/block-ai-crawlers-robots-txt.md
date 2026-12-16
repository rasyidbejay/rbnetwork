---
title: Should you block AI crawlers on your website?
description: Which AI crawlers to allow or block in robots.txt, what blocking GPTBot or Google-Extended changes, and how Google's AI opt-out in Search Console works.
topic: web-development
type: guide
pubDate: 2026-12-30T01:00:00.000Z
draft: true
cover: /images/articles/block-ai-crawlers-robots-txt.jpg
coverAlt: Laptop with a dark code editor open, a coffee mug and a notebook on the desk.
coverCredit: Daniil Komov on Pexels
summary:
  - Most business sites should let search crawlers in, so Google and ChatGPT search can show them. Training crawlers are a separate choice.
  - OpenAI says its OAI-SearchBot (search) and GPTBot (training) settings are independent. Blocking GPTBot does not remove you from ChatGPT search.
  - Google-Extended controls Gemini training and grounding in Gemini apps. It does not affect inclusion in Google Search or AI Overviews.
  - Since 31 August 2026, every Search Console property can switch on a setting that removes the site from AI Overviews, AI Mode and Discover's AI features, links included.
  - Cloudflare has asked new domains since July 2025 whether to allow AI crawlers. Check your settings, because a default block may not be what you want.
sources:
  - title: Overview of OpenAI crawlers (OpenAI, checked 16 December 2026)
    url: https://developers.openai.com/api/docs/bots
  - title: What opting out of Google's AI search features means now (Search Engine Journal, 1 August 2026)
    url: https://www.searchenginejournal.com/what-opting-out-of-googles-ai-search-features-means-now/584321/
  - title: Search generative AI control (Search Console Help, checked 16 December 2026)
    url: https://support.google.com/webmasters/answer/16908024?hl=en
  - title: AI features and your website (Google Search Central, updated 2 December 2026)
    url: https://developers.google.com/search/docs/appearance/ai-features
  - title: Our approach to website controls for Search AI features (Google, 28 January 2026)
    url: https://blog.google/products-and-platforms/products/search/search-ai-features-controls/
  - title: Cloudflare just changed how AI crawlers scrape the internet at large (Cloudflare, 1 July 2025)
    url: https://cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large
faq:
  - question: Will blocking GPTBot remove my site from ChatGPT?
    answer: Not from ChatGPT search, according to OpenAI. GPTBot collects content that may be used to train models, while OAI-SearchBot decides whether your site can appear in ChatGPT search answers. OpenAI says each setting is independent.
  - question: Does blocking Google-Extended remove me from AI Overviews?
    answer: No. Google-Extended controls training of Gemini models and grounding in Gemini apps and Vertex AI. Google's crawler documentation says it does not affect inclusion in Search and is not a ranking signal. AI Overviews use the normal Googlebot crawl.
  - question: How do I remove my site from AI Overviews but stay in Google Search?
    answer: Use the Search generative AI control under Settings in Search Console. Google says excluding your site removes it from AI Overviews, AI Mode and Discover's AI features, links included, and is not used as a ranking signal for the rest of Search. It usually takes effect within a few days. The older option, nosnippet, also removes your normal snippets.
  - question: Does robots.txt stop all AI bots?
    answer: No. robots.txt is a request, and well-behaved crawlers follow it. OpenAI says robots.txt rules may not apply to ChatGPT-User, which fetches pages when a person asks ChatGPT to. To block bots that ignore robots.txt, you need firewall or bot rules at your host or CDN.
  - question: Do I need an llms.txt file?
    answer: Not for Google. Google says llms.txt is ignored by Google Search and that no special AI files are needed to appear in its AI features. Other AI companies may read it, but there is no evidence that it changes how often you are cited.
  - question: How long does a robots.txt change take to work?
    answer: OpenAI says changes for its search crawler can take about 24 hours to take effect. Google rereads robots.txt regularly, usually within a day. Check the live file at yourdomain.com/robots.txt after every change.
---

Short answer: for most businesses in Malaysia and Singapore, allow the crawlers that power search, block training crawlers only if you have a reason, and check that your host has not made the choice for you. Being found in Google and ChatGPT search usually matters more to a small business than keeping its service pages out of training data.

## Search crawlers and training crawlers are different

AI companies now run more than one crawler, and each does a different job.

| Crawler | Company | What it does | If you block it |
| --- | --- | --- | --- |
| Googlebot | Google | Crawls for Google Search, including AI Overviews and AI Mode | You drop out of Google Search |
| Google-Extended | Google | A robots.txt token for Gemini training and grounding in Gemini apps | No effect on Search, according to Google |
| OAI-SearchBot | OpenAI | Finds pages for ChatGPT search answers | You stop appearing in ChatGPT search answers |
| GPTBot | OpenAI | Collects content that may train OpenAI's models | No effect on ChatGPT search, according to OpenAI |
| ChatGPT-User | OpenAI | Fetches a page when a person asks ChatGPT to | robots.txt may not apply, OpenAI says |

OpenAI's crawler page says each setting is independent. You can allow OAI-SearchBot and block GPTBot, for example.

## What Google's new opt-out does

Until 2026, the only way to keep content out of AI Overviews was the nosnippet rule, which also removes your normal search snippets. Google said in January 2026 that it was exploring a way for sites to opt out of its generative AI features specifically.

A "Search generative AI" setting now sits under Settings in Search Console. It started with UK sites in June 2026, Search Engine Journal reported, and Google says it reached all websites worldwide on 31 August 2026. Excluding a site removes it from AI Overviews, AI Mode and Discover's AI features, links included. It works for a whole property, not page by page, and does not affect AI training, which Google-Extended controls.

For most businesses, turning it on is a poor trade. AI answers on Google are where a growing share of searches start, and opting out removes your link from them.

## Check your host before you edit robots.txt

Cloudflare said on 1 July 2025 that it would block AI crawlers by default for content accessed without permission, and that every new domain would be asked whether to allow them. If your site sits behind Cloudflare, a choice made at sign-up may already block bots you want.

Some security plugins and hosts also block unknown bots. Open your host or CDN dashboard and look for AI crawler or bot settings before you assume robots.txt is the only control.

## A sensible robots.txt for a business site

This allows search crawlers and blocks the two main training tokens. Change it to suit your own choice.

```
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: *
Allow: /

Sitemap: https://www.example.com.my/sitemap.xml
```

If you are happy for your content to be used in training, which can help AI tools describe your business correctly, simply leave out the first two blocks. Either way, do not block Googlebot or OAI-SearchBot unless you want to vanish from those search tools.

<figure class="ph"><img src="/images/articles/block-ai-crawlers-robots-txt-1.jpg" alt="Code editor showing a robots.txt file that blocks GPTBot and Google-Extended, allows all other crawlers and lists a sitemap." width="1600" height="900" loading="lazy" decoding="async"><figcaption>The robots.txt example from this article</figcaption></figure>

## Which choice suits which site

There is no single right answer, so match the choice to how the site earns its keep.

- **Service businesses and shops.** Allow search crawlers. Being named in AI answers can bring enquiries, and your pages are mostly sales pages anyway.
- **Publishers and bloggers.** Your articles are the product. Many block training crawlers and keep search crawlers, then watch whether AI answers send visits.
- **Paid or members-only content.** Keep it behind a login. robots.txt is public and only a request, so it is no lock.
- **Sites with sensitive pages.** Admin areas, test pages and private files should be protected by passwords or noindex, not just hidden from AI bots.

## How to check it worked

1. Open yourdomain.com/robots.txt in a browser and read what is live.
2. In Search Console, use the robots.txt report to check that Google can read the file.
3. Look at your server or CDN logs for the crawler names above.
4. Ask ChatGPT about your business a day or two later and see whether it cites your pages.
4. Ask ChatGPT about your business a day or two later and see whether it cites your pages.
5. Repeat these checks whenever you change host, CDN or security plugin, because bot settings can change without notice.

For the wider picture of getting named in AI answers, read our guide on [getting your business named in AI answers](/ai-search/ai-answers-local-business-malaysia-singapore/), and our earlier piece on [making a website ready for AI agents](/web-development/ai-agent-ready-website/).

## What we still do not know

We have not tested the Search Console opt-out on this site. Search Engine Journal reported that page-level controls are due by March 2027, so for now the choice covers a whole property or section. Crawler names and rules change, so check each company's own page before you rely on a list, including this one.
