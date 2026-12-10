# Platform account standards and deactivation policies (Uber, Lyft, DoorDash, Instacart) - US

Research date: 2026-12-10. Method note: several official pages blocked automated fetching (HTTP 403 on help.doordash.com, lyft.com/hub, lyft.com/blog and cdle.colorado.gov; 404 on the Minnesota DLI PDFs that previously hosted Uber/Lyft deactivation presentations). Where a figure comes only from a search-engine summary of an official page rather than a direct fetch, it is marked "(search snippet, not fetched)". Pages fetched directly: Uber US Community Guidelines, Uber US deactivations page, Instacart Shopper Guidelines, Instacart "Changes to customer ratings" post, a Rideshare Guy article.

### Summary table (what is published)

| Platform | Metric | Published threshold | Window / computation | City-varying? | Where published | Warning steps | Appeal path |
|---|---|---|---|---|---|---|---|
| Uber (rides) | Rider-to-driver star rating | Not published as a number; "city minimum". A 2023 Uber filing to Minnesota reportedly said 4.5 for Minneapolis-St. Paul (search snippet; PDF now 404) | Average of last 500 rider ratings; ratings from "overly negative or biased" riders excluded | Yes, explicitly | uber.com/us/en/drive/safety/deactivations/ ; Community Guidelines | Notified when "approaching the minimum", tips shared | In-app Review Center (submit evidence); Support |
| Uber (rides) | Cancellation rate | No US number published. Older/other-market pages: per-city maximum based on area average (2016 blog; Puerto Rico policy) | Cancelled trips / accepted trips | Yes (per older pages) | Puerto Rico deactivation policy; 2016 Uber blog | Alerts when high (PR policy) | Same |
| Uber (Eats/delivery) | Cancellation after accepting | No number; "consistently cancel after accepting" can lose all delivery access | Not stated | Not stated | US Community Guidelines (last modified 8/11/2025) | Not stated | Same |
| Uber | Acceptance rate | No minimum; consecutive declines can temporarily toggle driver offline (not deactivation) | Consecutive declines | No | Community Guidelines | Toggle offline | n/a |
| Lyft | Driver rating | Not published; "consistently low ratings" risk deactivation; third-party estimates 4.6-4.8 (unverified) | Not confirmed from official page this session | Reportedly varies by city (third-party) | lyft.com/hub "ratings and cancellations" (403) | Driver app / summary emails flag issues (search snippet) | In-app/help center appeal; "specialized support team dedicated to deactivation appeals" (early 2024 release) |
| Lyft | Cancellation rate | Not published; only driver-initiated cancels count (rider cancels and no-shows don't) | Not confirmed | Third-party claims highest cancellers "per region" deactivated | lyft.com/hub (search snippet) | Not confirmed | Same |
| Lyft | Acceptance rate | No minimum (third-party) | n/a | n/a | n/a | n/a | n/a |
| DoorDash | Customer rating | 4.2 minimum | Last 100 customer ratings; unrated orders don't count | No (country-level policy) | help.doordash.com Dasher Ratings Explained + Deactivation Policy US (search snippet, 403) | Not confirmed | Deactivation appeal; objective-metric deactivations may be excluded from appeal review (AU page) |
| DoorDash | Completion rate | 90% per current help pages (search snippet); older figure 80% widely cited - conflict unresolved | Last 100 orders/offers | No | Same | "may lose access to certain opportunities or your account may be deactivated" | Same |
| DoorDash | On-time rate | No numeric deactivation minimum; "repeated contract violations for late deliveries may result in deactivation" | Last 100 completed offers | "pilot cities" wording | Dasher Ratings Explained (search snippet) | Contract violation notices | Same |
| DoorDash | Acceptance rate | No minimum; affects Dasher Rewards (Silver/Gold/Platinum) status only | Rewards uses composite score | Rewards is a pilot | Dasher Ratings Explained; Overall Dasher Rating pilot page | n/a | n/a |
| Instacart | Customer rating | No published deactivation threshold; 4.7 needed "to stay prioritized for batches" | Last 100 ratings; lowest 1 (or 2 at 100+) dropped; other forgiveness rules | No | company.instacart.com "Changes to customer ratings" (Nov 15, 2023) | n/a | n/a |
| Instacart | Late / incomplete / cancelled batches, complaints | No numbers: "Repeated failure to deliver orders within the delivery window", "Failure to complete an accepted batch", "repeated customer or retailer complaints" | Not stated | California-specific provisions exist | shoppers.instacart.com/guidelines | Possible temporary suspension during investigation | Reply with evidence to Trust & Safety deactivation email |

## Uber (rides and Eats)

### Takeaway
Uber publishes that a minimum star rating exists and varies by city, computed over the last 500 rider ratings, but does not publish the number for any US city; cancellation-rate limits are published as a concept (rides: older/other-market pages; delivery: US guidelines) without numbers, and acceptance rate is not a deactivation metric. Appeals go through an in-app Review Center.

### Cited Findings
- US Community Guidelines (covers US and Canada together) say "Minimum average ratings may vary in each city based on factors like cultural differences"; drivers below their city's minimum may lose access; "If your ratings are approaching the minimum limit, we will let you know." No number given. Page "Last modified: 8/11/2025." — [Uber Community Guidelines (US)](https://www.uber.com/legal/en/document/?name=general-community-guidelines&country=united-states&lang=en)
- Same page: delivery people "may lose access to all delivery opportunities if you consistently cancel after accepting requests" (no threshold); consistently declining consecutive requests may temporarily toggle the account offline, but the driver can go back online at any time (not deactivation). — [Uber Community Guidelines (US)](https://www.uber.com/legal/en/document/?name=general-community-guidelines&country=united-states&lang=en)
- Same page: Uber may "put a hold on your account or turn your account inactive until our review is complete"; immediate loss of access for discrimination, violence, sexual misconduct, harassment, fraud; Support contact if error suspected. — [Uber Community Guidelines (US)](https://www.uber.com/legal/en/document/?name=general-community-guidelines&country=united-states&lang=en)
- US deactivations page: US driver ratings are "an average of the last 500 ratings from riders"; ratings from overly negative or biased riders excluded; loss of access for ratings below the city minimum (number not stated); categories include background checks, expired documents, safety (failed Real-Time ID Check, unsafe driving), fraud, discrimination/refusal of service animals, delivery-only cancellation abuse / food theft / time-on-trip fraud; partial loss of specific earning opportunities possible. — [Uber US Deactivations](https://www.uber.com/us/en/drive/safety/deactivations/)
- Advance notice "whenever possible"; appeals via in-app Review Center where drivers request a review and submit evidence such as audio or video; drivers at risk of permanent deactivation for drug-impaired driving may choose a drug test that Uber pays for; no review timeline stated. — [Uber US Deactivations](https://www.uber.com/us/en/drive/safety/deactivations/)
- Uber's Puerto Rico deactivation policy says the rating threshold reflects differences in how riders in different cities rate, and drivers are alerted when cancellation rate is high and may be deactivated if it keeps exceeding the maximum (search snippet, not fetched; Puerto Rico page, not US mainland). — [Uber PR deactivation policy](https://www.uber.com/pr/en/legal/deactivation-policy/)
- A 2016-era Uber blog post said each city has a maximum cancellation rate based on the average cancellation rate of drivers in that area; cancellation rate = trips cancelled / trips accepted (search snippet; dated 2016). — [Uber blog: driver deactivation policy](https://www.uber.com/blog/driver-deactivation-policy)
- A 2023 Uber presentation to Minnesota DLI reportedly listed a 4.5 minimum for Minneapolis-St. Paul (search snippet; the PDF now returns 404, so unconfirmed). — [MN DLI Uber presentation (dead link)](https://dli.mn.gov/sites/default/files/pdf/tnc_uber_driver_access_to_platform_092623.pdf)
- Washington State: Uber drivers gained appeal rights under a "first-in-nation agreement" (state-regulated agreement with the Driver Resource Center) (headline from search result; not fetched). — [WA L&I](https://lni.wa.gov/news-events/article/23-26)
- Seattle has a TNC Driver Deactivation Rights Ordinance (search result; not fetched). — [Seattle Office of Labor Standards](https://www.seattle.gov/laborstandards/ordinances/tnc-legislation/driver-deactivation-rights-ordinance)
- New York City: legislation described (May 2026) as barring deactivation without valid reason, requiring typically 14 days' advance notice for non-serious issues, independent appeals and possible reinstatement with back pay; California Prop 22 requires appeal processes, and a 2026 lawsuit alleges they are inconsistent. — [The Rideshare Guy, updated May 12, 2026](https://therideshareguy.com/ubers-new-deactivation-policies-are-drivers-finally-getting-protection/)

### Inferences
- An app cannot encode Uber's US rating floor from public sources; it can only encode "last 500 ratings, city-specific floor, unpublished." Any number (e.g., 4.5 MSP 2023, ~4.6 older SF reports) is stale or anecdotal.
- Acceptance rate should be modeled as a non-deactivation metric for Uber (temporary offline toggle only).
- Deactivation rights are increasingly set by city/state law (Seattle, WA state, NYC, CA Prop 22, Illinois, Minnesota), so the "rules library" may be more reliable on legal appeal rights than on platform metric thresholds.

### Gaps
- No current US city-by-city rating minimum or cancellation maximum could be confirmed from an official page.
- Could not confirm a separately branded "Driver Appeals Center" on official US pages; the US page names an in-app "Review Center." Washington agreement details (independent review body, eligible deactivation types) not fetched.
- Uber Eats courier rating minimum and window not confirmed separately from rides.
- Status of NYC Intro 276 / enacted ordinance not independently confirmed.

## Lyft

### Takeaway
Lyft publishes no numeric rating minimum or cancellation maximum; its hub only says consistently low ratings or high cancellations put drivers at risk. Appeals are internal (second Safety-team reviewer; specialized appeals team announced early 2024); official pages could not be fetched directly this session.

### Cited Findings
- Lyft's hub says consistently low ratings can put drivers at risk of deactivation; only rides the driver cancels (or declines, per the summary) count toward cancellation rate, while passenger cancellations and no-shows don't (search snippet; page returned 403). — [Lyft Hub: Ratings and cancellations](https://www.lyft.com/hub/posts/ratings-and-cancellations)
- Third-party guides put the risk zone at roughly 4.6-4.8 and say Lyft does not publish the minimum because it can vary by city; one guide says Lyft has no maximum cancellation rate but periodically deactivates the highest cancellers per region; another says no minimum acceptance rate (all unverified third-party). — [Ridesharing Driver: Lyft deactivation](https://www.ridesharingdriver.com/lyft-deactivation/); [The Rideshare Guy: Lyft deactivation](https://therideshareguy.com/lyft-deactivation/); [Gigworker](https://www.gigworker.com/income/lyft)
- California Lyft Rewards program tracks rating, cancellation rate, and safety flags (rewards tier, not deactivation; search snippet). — [Lyft Hub: new Lyft Rewards program California](https://www.lyft.com/hub/posts/new-lyft-rewards-program-California)
- Early 2024 driver release: Lyft added a channel for drivers to submit new information with direct access to a specialized support team dedicated to deactivation appeals (search snippet; page 403). — [Lyft blog: early 2024 driver release](https://www.lyft.com/blog/posts/early-2024-driver-release)
- Lyft told Documented that after a deactivation following investigation, a driver can request review and another member of Lyft's Safety team reviews the evidence; an AALDEF report (Oct 2025) found most surveyed Uber/Lyft drivers had deactivation process issues and reported >90% of drivers who appealed remained locked out; Lyft disputed the findings; NYC DCWP said Lyft has not been open about its internal review standards. — [Documented NY, Oct 29, 2025](https://documentedny.com/2025/10/29/majority-uber-lyft-drivers-deactivated-report-aaldef/)
- Lyft typically allows one formal appeal per deactivation, decided by email; drivers can submit dashcam footage/photos (secondhand blog). — [The Rideshare Guy](https://therideshareguy.com/ubers-new-deactivation-policies-are-drivers-finally-getting-protection/)
- Chicago drivers sued Uber, Lyft and the city arguing no independent review process exists; Illinois governor signed a law paving the way for a deactivation appeals process (search snippets; not fetched). — [Fox 32 Chicago](https://www.fox32chicago.com/news/rideshare-driver-sues-uber-lyft-chicago-deactivation-rules); [CBS Chicago](https://www.cbsnews.com/chicago/news/chicago-rideshare-drivers-call-deactivation-hearings)

### Inferences
- Lyft is the least "rules-library-friendly": no published numbers, and its help/hub pages block automated retrieval.
- The "2024-2025 announced deactivation appeals changes" appear to be the early-2024 specialized appeals team plus state/city-mandated processes, not a new published independent panel.

### Gaps
- No found official Lyft announcement in 2025 of a new independent appeals panel; could not confirm.
- Lyft rating window (e.g., last 100 rated rides) not confirmed from an official page this session.
- Minnesota Lyft deactivation presentation (2023) is now 404.

## DoorDash

### Takeaway
DoorDash is the most explicit: customer rating minimum 4.2 (last 100 ratings) and a completion-rate minimum (current help pages show 90%; 80% is a widely cited older figure), with acceptance rate having no minimum and affecting only Dasher Rewards. All DoorDash help pages returned 403 to automated fetching, so numbers below are from search-engine summaries of official pages.

### Cited Findings
- Minimum customer rating 4.2, based on last 100 customer ratings (out of 5); unrated orders don't affect the score (search snippet; 403). — [DoorDash: Dasher Ratings Explained](https://help.doordash.com/en-us/dashers/article/dasher-ratings-explained)
- Completion rate: US help page says "you will need to maintain a 90% completion rate in order to stay active"; Canadian page lists 90% over last 100 orders (search snippet; 403). Conflict: 80% is a commonly cited figure from earlier policy versions; the switch date could not be confirmed. — [DoorDash Deactivation Policy (US)](https://help.doordash.com/dashers/s/deactivation-policy-us?language=en_US); [DoorDash Dasher Ratings Explained (CA)](https://help.doordash.com/en-ca/dashers/article/dasher-ratings-explained)
- A Colorado-hosted copy of DoorDash's policy says thresholds are set out on a separate page and "if your completion rate falls below the threshold, you may lose access to certain opportunities or your account may be deactivated" (search snippet; 403). — [Colorado CDLE copy of DoorDash policy](https://cdle.colorado.gov/sites/cdle/files/doordash_english.pdf)
- On-time rate: how often offers are completed within the expected delivery time shown at acceptance, over last 100 completed offers ("in pilot cities" wording); "repeated contract violations for late deliveries may result in deactivation" (search snippet). — [DoorDash: Dasher Ratings Explained](https://help.doordash.com/dashers/s/article/Dasher-Ratings-Explained?language=en_US)
- Acceptance rate: no minimum requirement; higher acceptance can help stay busy and factor into Rewards status (search snippet). — [DoorDash: Dasher Ratings Explained](https://help.doordash.com/en-us/dashers/article/dasher-ratings-explained)
- Overall Dasher Rating pilot: composite 0-100 score (acceptance 25, completion 35, on-time 30, customer rating 10 per search summary; another version lists six factors) determines Rewards status Silver/Gold/Platinum (search snippet; conflicting factor lists). — [DoorDash: Overall Dasher Rating](https://help.doordash.com/dashers/s/article/Overall-Dasher-Rating?language=en_US); [DoorDash news: rewards program pilot](https://about.doordash.com/en-us/news/making-our-rewards-program-even-more-flexible)
- Australia version says appeal review does not apply to deactivations based on objective metrics such as minimum customer rating or completion rate (non-US; search snippet). — [DoorDash Deactivation Policy AU](https://help.doordash.com/dashers/s/deactivation-policy-au?language=en_AU)

### Inferences
- DoorDash rules can be encoded as: customer rating >= 4.2 over last 100 ratings; completion rate >= 90% (verify) over last 100 offers; on-time/late handled via contract violations (no number); acceptance rate = rewards only. Completion rate and on-time rate are computable from trip records if declines/unassigns are captured; customer rating is not (ratings are only in-app).
- Top Dasher appears to have been replaced/supplemented by Dasher Rewards (Silver/Gold/Platinum); its acceptance-rate requirement is not a deactivation rule.

### Gaps
- Could not directly fetch any DoorDash help page (403); exact current US completion-rate number (90% vs 80%) and effective date unconfirmed.
- Warning/notice steps before metric-based deactivation not confirmed.
- US appeal eligibility for metric-based deactivations (vs. AU exclusion) not confirmed.

## Instacart

### Takeaway
Instacart publishes qualitative service standards (repeated lateness, incomplete batches, repeated complaints) with no numbers and no deactivation rating floor; the only published number is 4.7 to stay prioritized for batches, over the last 100 ratings with forgiveness rules. Appeals are by replying with evidence to the Trust & Safety email.

### Cited Findings
- Guidelines: "Failure to abide by these Guidelines may result in a Shopper's account being deactivated"; Instacart may temporarily suspend access during investigation; standards include "Providing services that lead to repeated customer or retailer complaints," "Repeated failure to deliver orders within the delivery window specified by the customer," "Repeated failure to complete an order within a reasonable period," "Failure to complete an accepted batch as offered" — no numeric thresholds or warning steps; no date ("We will update the Guidelines as necessary"). — [Instacart Full Service Account Access Guidelines](https://shoppers.instacart.com/guidelines)
- Appeals: "you may submit evidence to appeal the deactivation decision by responding to the email" from Trust & Safety; no deadline or timeline. California-specific provisions (extra training before batches; zero-tolerance drug/alcohol suspension). — [Instacart Guidelines](https://shoppers.instacart.com/guidelines)
- Ratings (Nov 15, 2023): based on last 100 ratings (not orders); lowest rating dropped before 100 ratings, 2 lowest dropped at 100+; ratings removed from customers who gave fewer than 4 stars on their last 5 orders, for replacement issues, severe weather, low inventory, customer fraud, app outages; "average rating of 4.7 or above to stay prioritized for batches"; no deactivation threshold stated. — [Instacart: Changes to customer ratings](https://company.instacart.com/shopper-community/changes-to-customer-ratings)
- An earlier Instacart post described dropping ratings from customers who gave fewer than 5 stars on their last 3 orders (date unconfirmed; superseded). — [Instacart: Changing how ratings work](https://instacart.com/company/shopper-community/changing-how-ratings-work)
- Third-party claims (e.g., cancellation above 15% puts account at risk; <15% of appeals succeed) have no cited data and are unverified. — [Ridester: Instacart deactivation](https://www.ridester.com/instacart-deactivation/)
- "Reliability incidents" as a metric appears in a 2020 Inquirer article (largely in-store employee context); no current official source ties it to full-service shopper deactivation. — [Philadelphia Inquirer, Aug 31, 2020](https://www.inquirer.com/business/instacart-metrics-groceries-time-pressure-bathroom-breaks-jobs-20200831.html)

### Inferences
- Instacart's 4.7 is a batch-priority threshold, not a deactivation rule; a rules library should label it as such.
- "Repeated" lateness/cancellation rules are unquantified, so an app can only provide trend alerts, not threshold alerts.

### Gaps
- No official numeric thresholds for lateness, cancellations, or reliability incidents found.
- Colorado-hosted Instacart deactivation policy PDF returned 403; contents unconfirmed.

## Publication stability, machine-readability, change frequency, per-city variation

### Takeaway
None of the four publishes standards in machine-readable form; they live in help-center HTML that often blocks automated access, pages rarely carry change logs, and only Uber explicitly says thresholds vary by city (without publishing them). A reliable public "rules library" is feasible for metric definitions/windows and appeal channels, not for exact per-city thresholds.

### Cited Findings
- Automated fetching returned 403 for help.doordash.com (multiple URL formats), lyft.com/hub, lyft.com/blog, and cdle.colorado.gov PDFs; MN DLI TNC PDFs (2023) returned 404 (direct observation this session). — [DoorDash help](https://help.doordash.com/en-us/dashers/article/dasher-ratings-explained); [Lyft hub](https://www.lyft.com/hub/posts/ratings-and-cancellations)
- Uber's US Community Guidelines carry a "Last modified: 8/11/2025" stamp; the US deactivations page carries only a copyright year. — [Uber Community Guidelines](https://www.uber.com/legal/en/document/?name=general-community-guidelines&country=united-states&lang=en); [Uber Deactivations](https://www.uber.com/us/en/drive/safety/deactivations/)
- Instacart guidelines carry no date; the ratings post is dated Nov 15, 2023. — [Instacart Guidelines](https://shoppers.instacart.com/guidelines); [Instacart ratings post](https://company.instacart.com/shopper-community/changes-to-customer-ratings)
- Colorado's labor department (CDLE) hosts copies of platform deactivation policies (DoorDash, and a "colorado_deactivation_policy" document), suggesting a state filing/transparency requirement (search results; not fetched). — [CDLE DoorDash policy](https://cdle.colorado.gov/sites/cdle/files/doordash_english.pdf); [CDLE deactivation policy](https://cdle.colorado.gov/sites/cdle/files/colorado_deactivation_policy.pdf)
- Per-city: Uber explicitly city-varying rating floor; DoorDash and Instacart country-level; Lyft unclear (third-party says city-varying). — sources above.

### Inferences
- Change history in the last two years: Instacart ratings window change (Nov 2023); Uber guidelines revised Aug 2025; Lyft appeals team (early 2024); DoorDash completion threshold possibly moved (80% to 90%, unconfirmed) and Rewards pilot. Legal regimes (NYC, Seattle/WA, CA, IL, MN, CO) changed more than platform metrics did.
- A practical approach: monitor the handful of official URLs for content diffs, and supplement with state regulator filings (CO, MN, WA) which can be more stable.

### Gaps
- Could not verify exact edit history of any page (no Wayback queries performed within budget).
- The specific Colorado statute requiring the filings was not confirmed.

## In-app metric names, computation and windows (for computing from trip records)

### Takeaway
Most published metrics use rolling "last N" windows: Uber rating last 500 ratings; DoorDash customer rating last 100 ratings, completion and on-time last 100 offers/orders; Instacart rating last 100 ratings with dropped lows. Ratings cannot be reconstructed from trip records; completion/cancellation/on-time can be approximated if offer, accept, decline and unassign events are captured.

### Cited Findings
- Uber: rating = average of last 500 rider ratings, biased raters excluded; cancellation rate = cancelled / accepted trips (older page). — [Uber Deactivations](https://www.uber.com/us/en/drive/safety/deactivations/); [Uber blog 2016](https://www.uber.com/blog/driver-deactivation-policy)
- DoorDash: Customer Rating (last 100 ratings), Completion Rate (last 100), On-Time Rate (last 100 completed offers, measured against expected delivery time at acceptance), Acceptance Rate (no minimum; rewards). — [DoorDash Ratings Explained](https://help.doordash.com/en-us/dashers/article/dasher-ratings-explained)
- Instacart: last 100 ratings, 1-2 lowest dropped, multiple exclusion rules. — [Instacart ratings post](https://company.instacart.com/shopper-community/changes-to-customer-ratings)
- Lyft: cancellation rate counts only driver-initiated cancellations (search snippet). — [Lyft Hub](https://www.lyft.com/hub/posts/ratings-and-cancellations)

### Inferences
- Platform exclusion rules (biased raters, forgiven ratings, cancellations excluded for safety/unassign reasons) mean any self-computed metric will diverge from the in-app number; the app should present estimates and encourage screenshot/import of in-app values.

### Gaps
- Lyft rating window, Uber acceptance/cancellation windows, Uber Eats courier metric windows, and DoorDash's exact completion-rate denominator (offers accepted vs. assigned, treatment of unassigns) not confirmed. Driver forum descriptions (Reddit) were not reviewed within the tool budget.
