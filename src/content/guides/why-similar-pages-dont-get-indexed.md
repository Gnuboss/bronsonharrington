---
title: Why similar pages don't get indexed
seoTitle: "Pages Not Indexed: Why Similar Pages Get Skipped and How to Fix It"
description: Service, location, promotion or game pages published but not indexed? The symptoms, the usual causes and the fixes in order, with a hub-and-spoke structure.
answer: Pages that are near copies of each other are usually grouped by Google, which indexes one and skips the rest. This hits programmatic service and location pages, similar promotions and casino game pages hardest. Check the status in Search Console, merge pages that don't earn their place, give each remaining page something only it has, and link them through a hub.
date: 2026-11-28
problem: We publish, but nothing ranks
fix: V01
stage: foundations
faq:
  - q: Is "Crawled - currently not indexed" always a problem?
    a: No. Google says it doesn't index all pages across the web, so this is a common message for many sites. It matters when the page is one you need to rank, and that is when you check it with the URL Inspection tool and look for what is keeping it out.
  - q: Are location pages against Google's policies?
    a: Not by themselves. Google's doorway abuse policy lists, as an example, multiple domain names or pages targeted at specific regions or cities that funnel users to one page. A location page that serves people in that place with content only it has is a different thing from a template with the town name swapped.
  - q: How different is different enough?
    a: Google doesn't publish a threshold. Its guidance for pages flagged as duplicates is to make the content differ substantially from the other page. A practical test is to remove the city, offer or game name and ask whether a reader could still tell which page they are on.
  - q: Can I use AI to write the variations?
    a: The tool isn't the test. Google defines scaled content abuse as many pages generated for the primary purpose of manipulating rankings, and says it applies no matter how the content is created. Variations that only reword the same text add nothing, however they are produced.
  - q: Should I noindex the weak pages or delete them?
    a: It is a judgment call per page. My preference is to merge near-duplicates into one stronger page with a redirect, and improve the pages that have a real reason to exist. A noindex keeps a page out on purpose, which is fine for pages users need but search doesn't.
  - q: How long until improved pages get indexed?
    a: Recrawling takes days to weeks, and not every page gets indexed even then. Judge progress by the share of pages indexed for each page type over several weeks, rather than by single URLs.
sources:
  - title: Page indexing report
    url: https://support.google.com/webmasters/answer/7440203
    publisher: Google Search Console Help
  - title: Spam policies for Google web search
    url: https://developers.google.com/search/docs/essentials/spam-policies
    publisher: Google Search Central
    date: "last updated 23 November 2026"
  - title: What is canonicalization
    url: https://developers.google.com/search/docs/crawling-indexing/canonicalization
    publisher: Google Search Central
    date: "last updated 20 August 2026"
---

## Symptoms

You probably have this problem if several of these are true:

- Search Console lists many of your service, location, promotion or game pages as **Crawled - currently not indexed**, or as duplicates where Google chose a different canonical.
- Pages were added in batches from one template, with the town, offer or game name swapped.
- A few pages from the batch are indexed and the rest never move.
- Indexed pages rank for their own name but not for anything broader.
- Your own pages compete with each other for the same query.

To confirm, open the Page indexing report in Search Console, filter by the page type or URL pattern, and compare how many pages are indexed with how many you published. Then run a sample of the missing URLs through URL Inspection.

## Causes

### Google grouped the pages as near copies

Google says that if it finds multiple pages that seem the same, or whose primary content is very similar, it clusters them together. It then picks the page that is, in its words, objectively the most complete and useful for search users and treats that one as the canonical. The report describes the others as pages Google will not serve in Search. This is the usual story behind a batch of templated pages where only a name changes. To test, look at the report's duplicate statuses and use URL Inspection to compare the canonical you declared with the one Google selected.

### The pages are thin, not just similar

A page can be unique and still not worth indexing. Google's page indexing report says it doesn't index all pages across the web, and a crawled page that isn't indexed is a common message. A page with a heading, a paragraph of generic text and a contact form gives a search engine little reason to keep it. To test, read the page cold and ask what a visitor learns here that they can't learn from the service page or the hub.

### The pattern looks like doorway pages

Google's spam policy describes doorway abuse as pages created to rank for specific, similar queries that lead users to intermediate pages that aren't as useful as the final destination. One of its examples is multiple domain names or pages targeted at specific regions or cities that funnel users to one page. Another is creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy. To test, ask whether each page exists to help someone in that place or with that offer, or only to hold a keyword.

### The content was produced at scale without added value

The same policy defines scaled content abuse as many pages generated for the primary purpose of manipulating search rankings and not helping users, and it applies "no matter how it's created". It names automated transformations such as synonymizing and translating as examples. Rewording one text forty times is the same problem as copying it. To test, put two pages from the batch side by side and check whether the second says anything the first doesn't.

### Similar offers and similar games read as duplicates

In sportsbook and casino, this is the version I see most. Promotions share a structure: a welcome offer, a deposit match, a free-bet or spin bundle, and terms that read much the same. Game pages share providers, mechanics and descriptions. When the pages differ only in a name and a figure, they cluster. To test, take two promotions or two games and list what a player could only learn from one of them.

### There is no structure tying the pages together

Pages with no hub, no internal links between related pages and no clear hierarchy look like a pile of near-identical URLs. Google's own policy contrasts them with a clearly defined, browseable hierarchy. To test, check whether every spoke is linked from a hub page, and whether the hub links out with descriptive anchors.

## Remedies

Work through these in order. The first two decide how many pages you are fixing.

### 1. Find out which status you are in

In the Page indexing report, separate pages that are crawled but not indexed from pages treated as duplicates. For duplicates, compare the canonical you declared with the one Google chose. Don't treat every unindexed page as an emergency, since Google doesn't index everything.

### 2. Decide which pages deserve to exist

For each group of near-identical pages, decide whether a reader or a searcher needs them as separate pages. If not, merge them into one stronger page and redirect the others to it. Fewer pages that are each complete usually beat many that are alike.

### 3. Give every remaining page something only it has

Add what the others can't claim:

- **Service and location pages:** real projects in that area, local conditions and regulations that apply there, the people who serve it, reviews from there, and pricing or timings that actually vary.
- **Promotions:** the exact terms, eligibility, wagering and expiry for that offer, who it suits, and how it differs from the offers most like it. State terms in one dated place, worded the same everywhere.
- **Games:** the rules, features and volatility as published by the provider, what the game is like to play, who it suits, and how it differs from the games it resembles.

Test each page with the same question: if you removed the name, could a reader tell which page this is?

### 4. Build a hub and spokes

Make one comprehensive hub page for each topic: the service, the area group, the promotion type or the game category. It does the comparing, answers the broad query, and links to each spoke with a descriptive anchor. Each spoke links back up and across to its closest siblings. The hub carries the breadth, so the spokes can be specific instead of repeating the same overview.

### 5. Clear the technical blockers

Make sure each page is indexable, has a self-referencing canonical, sits in the sitemap and is linked from a crawlable page. A page nothing links to is easy for Google to skip.

### 6. Publish in batches and measure per template

Add pages in small groups, and track the share of pages indexed for each page type in Search Console. If one template keeps failing, fix the template before adding more pages from it.

## From my work

In local SEO I see this regularly. Programmatic service and location pages get added for clients to widen their rankings and service areas and to support their Google Business Profiles, and many of them never get indexed. They need to be comprehensive enough and different enough from one another to earn a place in the index.

The same thing shows up in sportsbook and casino content. Promotions are similar by nature, so each has to be clearly differentiated or it reads as a duplicate. Casino game pages need the same separation from one another, so that each game gets its own exposure and none is treated as a copy. That is why I build this content as hubs and spokes.

A recent example, from a current engagement with a South African sportsbook (anonymised, figures rounded): the site's promotions came to 51 URLs. That was 17 promotions, each reachable at 3 different URLs, with the terms in images or pop-ups rather than crawlable text. To a search engine that is 17 pages repeated three times, with nothing on the page to tell them apart. The fix I specified was one evergreen URL per promotion type, terms in plain HTML, and a redirect map for the other two. It is in the platform brief for the provider and is not yet shipped, so I have no result to report.

Beyond that example, this is a pattern I've seen across many sites, and I'm not publishing a single before-and-after figure for it. What the Google documents above support is the mechanism: similar pages get clustered, and only one is shown.

## The data

Google's guidance on duplicates is plain about what happens. It says that "if Google finds multiple pages that seem to be the same or the primary content very similar, it clusters them together," and then chooses the page that is the most complete and useful as the canonical. In the page indexing report, it describes a page Google has treated as a duplicate as one it "will not serve in Search," and says the fix, if the page isn't actually a duplicate, is to make its content differ substantially from the other page.

On the unindexed pages themselves, Google says it doesn't index all pages across the web, so "crawled - currently not indexed" is a common message for many sites. That is why the useful question is not "why isn't every page indexed?" but "which of these pages do I need, and what does each one offer that the others don't?"
