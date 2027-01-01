# Never Fold editorial and usability audit

Scope: all 16 page routes, shared navigation/footer, records discovery, introductory claims, local-only actions, mobile layout and practical next steps. This is not a penetration test, a legal-accuracy certification, or an independent verification of court records.

## Findings addressed

| Finding | Evidence in previous interface | Change |
| --- | --- | --- |
| Records competed with the main homepage task | Large amber records panel appeared before situation selection | Replaced with two modest text links at the bottom of the homepage; 11px disclaimer beneath, 44px-high link targets |
| Repeated slogans replaced useful explanations | Homepage and family pages dismissed appointed lawyers and urged urgent purchases | Plain-language introductions, optional-book language and separation of legal help from purchases |
| Free situation choices looked like purchases | Book prices appeared directly on the free tool-selection buttons | Removed those price badges; actual book listings and prices remain unchanged |
| Incomplete archive presented as a complete history | Name search promised “One name. Whole timeline.” | Explicit archive limits, possible same-name matches and source checks |
| Local notebook sounded like a public service | Plea introduction said it fixed offer comparison “anonymously” | Clearly identifies a browser-only notebook; examples and their statistics are not reported local offers |
| A local form implied external submission | Correction description claimed the live site posted to an endpoint, but the handler only wrote localStorage | Description, button and confirmation now say nothing is sent or removed |
| Worksheet sounded predictive or paid | Case page promised “three ways out”; local pack action was labeled Unlock | Describes built-in text rules, possible omissions and a local preview, not a completed transaction |
| Tool categories were hard to identify | Group buttons displayed only 01–06 | Show the subject names and expose selected state |
| Tool content could diverge from the URL | Selected tool was copied into component state once | Read tool selection directly from validated router search, so URL/history navigation stays consistent |
| Repetitive dense panels made every page look alike | Condensed display headings, numbered labels and decorative panel corners throughout | Editorial serif headings, calmer sans-serif controls, removed decorative corner brackets, gentler borders and improved line height |
| Pages stopped without answering practical questions | Tools and reference pages lacked tailored limits and follow-up context | Added distinct preparation notes, expandable questions and a relevant next-step link on all 15 inner pages; expanded the homepage’s explanation of how to start |
| Directory examples could look like current activity | Sample changes appeared under Watched timelines | Label saved watches and example changes clearly and explain service fallback |

## Preserved

- Source-record names, amounts, charges, dates, URLs and record datasets.
- Legal calculations, deadline functions, product prices, checkout logic and authentication configuration.
- The existing dark/light theme choice, Facebook links and SEO/canonical work.
- Platform branding and preview bridge.

## Limits still requiring care

- Deadline descriptions and legal references have not been researched against current law in this pass. Calculated dates are not case-specific advice.
- Correction notes still do **not** reach the site owner. This pass makes the behavior explicit; it does not create a submission service.
- Case-watch registration depends on its existing endpoint. A local fallback does not send alerts.
- The case worksheet's local-pack preview is not payment verification. No paid entitlement system was implemented.
- Plea examples and directory example changes remain examples. No shared reporting backend was added.
- Accounts were not tested with real credentials; checkout and external agencies were not exercised.
- Existing template script-test and repository-wide lint failures are recorded in the PR. They are not hidden or weakened by this pass.
