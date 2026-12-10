# Shiftsure Can Guard Standing, Not Forecast Demand

Shiftsure can get most of the data its stay-safe half needs, about half of what its earn-more half needs, and none of the data behind its headline "which area has more orders right now, on which app" feature. No platform gives third parties live demand, surge or hotspot data. Competitors that come close either pool hundreds of thousands of accounts linked with worker logins or read the driver app's screen on the phone, and the plan rules out both. The per-worker data that does exist (trip-level earnings, ratings, acceptance and on-time rates) comes mainly through Argyle, the only connector found with a documented gig ratings schema. But Argyle does not publish which of those fields it fills for Uber, Lyft, DoorDash or Instacart, so the core of both halves depends on a sandbox check nobody has run yet. Argyle also works by logging in as the worker. That keeps passwords out of Shiftsure's database, but it does not get around platform terms. DoorDash's terms ban automated monitoring of Dasher accounts, Lyft's make the driver the sole authorized user, and in 2025 Lyft warned drivers that earnings trackers connecting this way could get them deactivated. That is a real problem for a product that promises account safety. The standing dashboard has a content gap too: only DoorDash publishes numeric minimums. Of the four planned appeal-pack jurisdictions, only Minnesota (rideshare) and Seattle (delivery) give workers enforceable, deadline-driven rights today. The recommended plan makes worker uploads the default, offers Argyle as an opt-in with a per-platform off switch, swaps the live hotspot view for historical patterns, and adds Washington State and Massachusetts to the appeal pack. This report is research, not legal advice; every legal point needs counsel's confirmation.

## Screenshots and worker history carry the plan; live demand has no source

The table scores each data need against the plan's four allowed sources: Argyle connections, screenshot reading, personal data downloads and worker input. "Confidence" is confidence in the verdict itself. Example: high confidence that a feed is unavailable means the research found no permitted source and has good reason to believe none exists.

| # | Data need (feature) | Best allowed source | Available? | Confidence | Main blocker |
|---|---|---|---|---|---|
| 1 | Own trip earnings by app, hour and place (best login time, shift plan) | Argyle Gigs; Uber/Lyft data download as fallback | Yes for Uber; likely for Lyft; uncertain for DoorDash and Instacart | Medium | Argyle's per-platform field coverage is not public; DoorDash data may arrive per shift, not per trip; DoorDash and Instacart export contents unknown |
| 2 | Which area is busier right now, per app (hotspot view) | None | No | High | Live demand exists only inside each driver app |
| 3 | Historical busy hours and areas, not personal (hotspot baseline) | NYC and Chicago open trip data; pooled Shiftsure data; events and weather feeds | Partial: rideshare in NYC and Chicago only | Medium | Published with a delay; no public delivery or grocery data; pooled data needs scale |
| 4 | Surge, Peak Pay and incentive windows (shift plan) | Worker input or screenshot; Argyle surge flags after the fact | Only by hand, or after the fact | High | Platforms show these only in-app |
| 5 | Star or customer rating (dashboard) | Screenshot; Argyle Ratings; Uber data download | Yes via screenshot; Argyle unconfirmed | Medium | Ratings cannot be rebuilt from trip records |
| 6 | Acceptance rate (dashboard) | Screenshot; Argyle `acceptance_rate` | Yes via screenshot | Medium | Low stakes: not a deactivation metric at Uber or DoorDash |
| 7 | Cancellation or completion rate (dashboard, alerts) | Screenshot; counting cancelled trips | Reliably only via screenshot | Low to medium | No Argyle field; Uber's download omits it |
| 8 | On-time or lateness rate (dashboard) | Screenshot; Argyle `ontime_rate` | Uncertain | Low | Population unknown; only DoorDash defines it publicly |
| 9 | Each platform's published minimum (thresholds, alerts) | Platform help pages; state filings | DoorDash only | High | Uber's floor varies by city and is unpublished; Lyft publishes nothing |
| 10 | Account hold or deactivation signal (alerts, appeal trigger) | Worker report; possibly Argyle status fields | Not reliably | Low | No documented field signals deactivation |
| 11 | Trip records, notices and messages (evidence log) | Uber download; worker uploads; California access request | Partial | Medium | Downloads exclude deactivation records and support-ticket text |
| 12 | Jurisdiction rules and deadlines (appeal pack) | Statutes, ordinances, agency rules | Yes, but changing fast | Medium | NYC litigation; several deadlines unverified |

Two patterns stand out. First, **screenshot reading is the real backbone of the stay-safe half**, not Argyle. Ratings are an overall average the platform computes, and the platforms apply exclusion rules that a third party cannot reproduce. Uber averages the last 500 rider ratings and drops "overly negative or biased" riders ([Uber Deactivations](https://www.uber.com/us/en/drive/safety/deactivations/)). Instacart drops each shopper's lowest one or two ratings and removes ratings from habitually harsh customers ([Instacart](https://company.instacart.com/shopper-community/changes-to-customer-ratings)). Any number Shiftsure computes itself will therefore differ from the in-app number the platform enforces. A screenshot of that in-app number is the only source that matches it exactly. Second, **the earn-more half rests on the worker's own history**, which is feasible, while its live features rest on data no one will sell. The sections below give the evidence for each verdict.

## Argyle fills the most gaps but logs in as the worker

Argyle's published schema is the closest fit to Shiftsure's needs of any provider found. Its Ratings object carries `rating`, `acceptance_rate`, `ontime_rate`, achievements and a rewards `tier` that could hold Uber Pro or Dasher Rewards status ([Argyle ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)). Its Gigs object carries the following for each trip ([Argyle gigs.yaml](https://docs.argyle.com/openAPI/gigs.yaml)):

- start and end times
- pickup and drop-off coordinates
- distance
- a full pay breakdown (pay, tips, bonus, platform fees)
- surge and rush flags
- a status that includes `cancelled`

The alternatives are much thinner. Truv's Shifts object has times and earnings but no location, tips, rating or acceptance fields ([Truv](https://docs.truv.com/api-reference/shifts/object.md)). Uber's own Driver API exposes ratings and account status, but Uber says "access to the Driver API is currently limited" ([Uber Developers](https://developer.uber.com/docs/drivers/introduction)). Lyft, DoorDash and Instacart have no official worker-data API.

The catch is that **the schema says which fields exist, not which fields are filled for these four platforms**. Argyle publishes per-platform coverage only through its authenticated Items API (`features.field_coverage`). An unauthenticated call returned HTTP 401 ([Argyle items.yaml](https://docs.argyle.com/openAPI/items.yaml)), and Argyle's gig guide warns that ratings are "available only when the connected source provides them" ([Argyle gig guide](https://docs.argyle.com/verticals/gig-and-workforce.md)). What indirect evidence exists is mixed:

- Princeton's FairFare tool pulled full Uber histories through Argyle, including per-trip fares, tips, distance and surge. It left Lyft out because "Lyft data through Argyle did not reveal rider prices" ([FairFare, arXiv](https://arxiv.org/html/2502.11273v2)).
- A UC Berkeley study using a different aggregator found that "DoorDash records came in aggregated at the shift level" ([UC Berkeley Labor Center](https://laborcenter.berkeley.edu/wp-content/uploads/2024/05/Appendix-Adjustments-to-the-Gridwise-Data.pdf)).

**Argyle has no cancellation-rate or completion-rate field.** No documented field signals a deactivation either. Its `employment_status` values of `inactive` and `terminated` are ones whose "definitions … vary by Item and can overlap" ([Argyle identities.yaml](https://docs.argyle.com/openAPI/identities.yaml)).

Operational limits matter for a safety product. Refresh frequency is set per platform; the schema's example value is five hours ([Argyle Ongoing Refresh](https://docs.argyle.com/overview/ongoing-refresh.md)). That makes Argyle-driven alerts hours late, not minutes. Connections fail in several documented cases ([Argyle connection errors](https://docs.argyle.com/api-reference/account-connection-errors)):

- the worker logs in with Google or Facebook (unsupported single sign-on)
- multi-factor authentication fails or the worker exits it
- the rideshare account has more than one driver
- the worker is logged in on another device

On the positive side, Argyle Link runs in a browser through its Web SDK, which suits a web app ([Argyle Web SDK](https://docs.argyle.com/link/initialization/web.md)). Pricing is unpublished ([G2](https://www.g2.com/products/argyle/pricing)). Secondary sources describe a fee per successful connection plus a monthly monitoring fee for each account ([FeaturedCustomers](https://www.featuredcustomers.com/vendor/argyle/faq)), and Argyle's docs confirm that re-enabling refresh bills a new connection ([Argyle accounts.yaml](https://docs.argyle.com/openAPI/accounts.yaml)). A four-app worker is therefore up to **four billable connections**.

Argyle's own terms fit the product. The October 2026 customer terms allow processing for "the products, services, or benefits the applicable Consumer is seeking" ([Argyle Customer Terms](https://argyle.com/legal/open-payroll/customer-terms)), and a worker-facing dashboard plainly qualifies. The same terms bar using Argyle data to furnish consumer reports to third parties without a separate Service Order. They also require the worker's consent, plus a fresh retrieval and fees, before data delivered for one purpose is reused for another. That second clause bears directly on pooling worker data for city-wide hotspot views.

**The platforms' terms are the bigger problem.** DoorDash's US deactivation policy lists as "Scraping" any "automated process and/or device to … monitor, conduct any systematic retrieval of data … from any portion of DoorDash platform." That text comes from a search extract, because the page blocked automated retrieval ([DoorDash Deactivation Policy](https://help.doordash.com/dashers/s/deactivation-policy-us)). A read-only connector that polls a Dasher's account fits that description. Lyft's terms make the driver "the sole authorized user" of the account ([Lyft Terms](https://www.lyft.com/terms)). Non-US versions of Uber's pages treat credential sharing and "unauthorized … apps or programs" as grounds for action ([Uber partner terms (LU)](https://www.uber.com/lu/en/legal/partner-terms-and-conditions/); [Uber deactivation review (KE)](https://www.uber.com/ke/en/drive/driver-app/deactivation-review)); the US wording was not confirmed.

Enforcement has moved past bots. In June 2025 Lyft warned drivers using **read-only** trackers (Gridwise, Solo, Maxymo, Mystro, GigU) that they risked deactivation, citing credential sharing and unrecognized devices ([The Rideshare Guy](https://therideshareguy.beehiiv.com/p/lyft-threatens-driver-deactivation-over-third-party-earnings-apps)). DoorDash tightened its login security in a way that cut off the Para app ([The Rideshare Guy](https://therideshareguy.com/para-app-tipping/)). FairFare's authors note that Argyle has "no relationship" with Uber and that "the TNC may learn which workers are participating" ([FairFare](https://arxiv.org/html/2502.11273v2)). The plan's no-stored-passwords rule is therefore met on paper only. Argyle holds the session, but from the platform's side the worker has still shared credentials. The deactivation risk falls on the worker, the person Shiftsure is meant to protect.

Shiftsure's own legal exposure is narrower but real. After *Van Buren* and the 2022 *hiQ* ruling, breaching a website's terms alone is unlikely to be a federal Computer Fraud and Abuse Act (CFAA) crime. But *hiQ* covered public pages, not accounts behind a login ([Ninth Circuit, hiQ](https://govinfo.gov/content/pkg/USCOURTS-ca9-17-16783/pdf/USCOURTS-ca9-17-16783-1.pdf)). For accounts behind a login, *Facebook v. Power Ventures* controls: user permission was enough until Facebook sent a cease-and-desist, and continued access after that letter violated the CFAA and California Penal Code 502 ([Justia](https://law.justia.com/cases/federal/appellate-courts/ca9/13-17102/13-17102-2016-07-12.html)). A product built on Argyle is defensible while workers authorize it and no platform objects. It needs the ability to shut off any one platform's connection immediately on notice. Contract-based claims such as inducing breach or tortious interference survive regardless. No lawsuit or public blocking action against Argyle or Gridwise was found, but absence of evidence is not proof.

## Live per-app demand has no lawful source

The "which area has more orders right now, on which app" feature cannot be built under the plan's constraints.

- **Uber:** The only official surge signal is a rider-side `surge_multiplier`, gated behind Uber business development. Uber's terms forbid using it for price comparisons ([Uber Developers](https://developer.uber.com/docs/riders/references/api/v1.2/estimates-price-get)).
- **Lyft:** Its developer SDK is marked deprecated and "no longer officially supported" ([GitHub](https://github.com/lyft/lyft-go-sdk)).
- **DoorDash:** Hotspots and Peak Pay appear only in the Dasher app, with a map that reportedly refreshes about every ten minutes ([Dasher blog](https://dasher.doordash.com/en-au/blog/doordash-hotspots); [DoorDash Help](https://help.doordash.com/en-us/dashers/article/peak-pay)).
- **Instacart:** No shopper-side demand data of any kind surfaced.

Competitors get close in ways Shiftsure has excluded. Gridwise (self-reported 1M+ gig workers) and Solo (about 150,000 workers in 2023) build their "best hours" and area insights from pooled account syncs that use the worker's login ([Gridwise](https://gridwise.io/features); [Gridwise Help](https://help.gridwise.io/hc/en-us/articles/360056867433-How-to-Fix-Account-Sync-Errors); [TechXplore](https://techxplore.com/news/2023-07-app-california-gig-workers-money.amp)). Offer-assistant apps such as Mystro, Maxymo and GigU read offer screens through Android accessibility services, and Uber and Lyft say they violate terms ([The Hustle](https://thehustle.co/news/the-third-party-apps-uber-and-lyft-are-trying-to-kill)).

Public data supports a credible **historical** baseline, mostly for rideshare. NYC's high-volume for-hire trip records identify the company through its license number, which allows Uber-versus-Lyft patterns by taxi zone and hour ([NYC TLC](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page)). Chicago's trip data rounds times to 15 minutes and locates pickups by census tract ([data.gov](https://catalog.data.gov/dataset/transportation-network-providers-trips-2025)). Both are published with a delay, so they show patterns, not current conditions, and **no comparable public data exists for DoorDash or Instacart demand**. Other sources have their own limits:

- Event feeds: PredictHQ claims forecast gains of roughly 6 to 30 percent, but every figure is vendor-reported ([PredictHQ](https://www.predicthq.com/events/ride-sharing-apps); [PredictHQ: Favor](https://www.predicthq.com/customers/favor)).
- Flight data: FlightAware's cheap Personal tier excludes commercial use, so a paid tier is needed ([FlightAware AeroAPI](https://flightaware.com/commercial/aeroapi/)).
- Google "popular times": reachable only by scraping, which Google's terms prohibit ([populartimes](https://github.com/m-wrzr/populartimes)).

Personal "best time to log in per app" is feasible from the worker's own history, with two caveats. First, a worker's history covers only the hours they actually worked. No competitor or study publishes how many weeks of history, or how many users per city, make such a recommendation reliable. Solo, for example, says only that it guarantees predictions once they "reach a certain level of reliability" ([Solo FAQ](https://worksolo.com/faq)). Second, the metric has to be defined explicitly. Median hourly earnings range from **$0.48 net** in non-California metros, after expenses and excluding tips ([eScholarship](https://escholarship.org/content/qt91m253q8/qt91m253q8.pdf)), to **$23.25 gross** under a pre-ride-time method in Seattle ([Cornell ILR](https://ecommons.cornell.edu/bitstream/handle/1813/74305/Cornell_Seattle_Uber_Lyft_Project_Report____Final_Version__JDD_accessibility_edits__7_14_2020.pdf)).

The research also points to a better feature. Two-thirds of drivers on one platform multi-app "more often than not," with spikes when scheduled pay rates change ([BU Platform Strategy paper](https://questromworld.bu.edu/platformstrategy/wp-content/uploads/sites/49/2025/07/PlatStrat2025_paper_165.pdf)). Incentive windows that the worker enters by hand or captures by screenshot are something Shiftsure can lawfully use and that workers respond to.

## Only DoorDash publishes a number to measure against

The plan's "metric against each platform's published minimum" assumes minimums are published. For most metrics they are not.

| Platform | What is published | What is not |
|---|---|---|
| DoorDash | Customer rating **4.2** over last 100 ratings; completion rate **90%** per current help pages (80% in older versions; not resolved) | On-time minimum (repeated lateness is a contract violation); acceptance rate affects rewards tiers only |
| Uber | Rating = last 500 rider ratings; minimum "may vary in each city" | Any US city's number; US cancellation limit; consecutive declines only toggle the driver offline |
| Instacart | **4.7** over last 100 ratings, but only "to stay prioritized for batches" | Any deactivation number; lateness and cancellation rules say "repeated" with no figure |
| Lyft | Only driver-initiated cancellations count toward cancellation rate | Any rating or cancellation number |

Sources: [DoorDash Ratings Explained](https://help.doordash.com/en-us/dashers/article/dasher-ratings-explained); [DoorDash Deactivation Policy](https://help.doordash.com/dashers/s/deactivation-policy-us?language=en_US); [Uber Community Guidelines](https://www.uber.com/legal/en/document/?name=general-community-guidelines&country=united-states&lang=en); [Uber Deactivations](https://www.uber.com/us/en/drive/safety/deactivations/); [Instacart ratings](https://company.instacart.com/shopper-community/changes-to-customer-ratings); [Instacart Guidelines](https://shoppers.instacart.com/guidelines); [Lyft Hub](https://www.lyft.com/hub/posts/ratings-and-cancellations).

The DoorDash figures come from search extracts, because DoorDash and Lyft help pages returned HTTP 403 to automated fetching. That also means a rules library cannot be kept current by crawling these pages. It needs manual monitoring, backed by state regulator filings such as the copies of platform deactivation policies that Colorado's labor department hosts ([CDLE DoorDash filing](https://cdle.colorado.gov/sites/cdle/files/doordash_english.pdf)). Old third-party figures, such as a reported 4.5 Uber minimum for Minneapolis–St. Paul in 2023, are stale or unconfirmed and should not drive alerts.

The fix is to label honestly rather than drop the feature. The dashboard should mark each metric as one of three kinds:

- a **published deactivation rule** (DoorDash rating and completion rate), which gets true threshold alerts
- a **published non-deactivation rule** (Instacart's 4.7 batch priority, DoorDash acceptance rate for rewards)
- **no published number** (all of Uber's and Lyft's floors), which gets trend alerts and a worker-set personal threshold

Alerts based on screenshot or Argyle data will lag by hours or days. Shiftsure also has no reliable machine signal that an account has been put on hold, so the deactivation-alert path should start from the worker reporting it, with Argyle connection errors as a secondary hint.

## Two of four planned appeal jurisdictions work today

The appeal pack is the product's most defensible asset: deactivation rights are published and have deadlines that software can compute, which platform metric thresholds do not. But the original four jurisdictions do not line up with the four apps the way the plan assumes.

| Jurisdiction | Who is covered | Status (Dec 2026) | Hooks for the appeal pack |
|---|---|---|---|
| Seattle, SMC 8.40 | Delivery and grocery workers, **not** rideshare | In force since Jan 1, 2025; city enforcement of some rights limited until June 1, 2027 | 14 days' notice; at least 90 days to challenge; right to the records behind the deactivation |
| Washington State, ESHB 2076 | Rideshare drivers statewide | In force | Written reason plus the policy allegedly violated; appeal deactivations of 3+ days with Driver Resource Center representation; fraud, assault and discrimination cases excluded |
| Minnesota, 181C.04 | Rideshare drivers only | In force since Dec 1, 2024 | At least 30 days to appeal; decision in 15 days (+15); "more likely than not" standard; list of prohibited reasons; pay for technical deactivations, capped at 21 days |
| NYC, Local Law 34 | App delivery workers | Takes effect Jan 17, 2027; Uber, Amazon and Instacart sued Oct 28, 2026 | Just cause; written explanation within 72 hours; six-year lookback for reinstatement |
| NYC, Local Law 52 | Uber/Lyft drivers | Blocked by a preliminary injunction, July 2026 | Only the 2025 TLC rules limiting app lockouts are in force |
| California | Rideshare drivers | Bargaining only (AB 1340) | No direct statutory appeal right found; the company's own process plus a data-access request |
| Massachusetts (AG settlement) | Uber/Lyft drivers | In force since Sept 2, 2024 | Written reason; every deactivation can be appealed |
| Colorado, SB24-075 | Rideshare drivers | In force | Written policy; reasons and consequences disclosed; no appeal right found |

Sources: [Seattle OLS](https://www.seattle.gov/laborstandards/ordinances/app-based-worker-deactivation-rights-ordinance); [OLS notice template](https://www.seattle.gov/documents/departments/laborstandards/notice%20template_notice%20of%20deactivation.pdf); [SHRR 260](https://seattle.gov/documents/Departments/LaborStandards/SHRR_260_Final_Rules_3.26.25_ADA.pdf); [OLS poster](https://seattle.gov/documents/Departments/LaborStandards/OLS_AppBasedWorkers_Deactivation2024_11x17poster_Final%20%281%29.pdf); [WA L&I](https://lni.wa.gov/workers-rights/industry-specific-requirements/transportation-network-company-drivers-rights/resource-center-and-deactivations); [Minn. Stat. 181C.04](https://www.revisor.mn.gov/statutes/cite/181C.04); [Law Commentary](https://www.lawcommentary.com/articles/uber-amazon-instacart-nyc-delivery-worker-law); [jtnylaw.com](https://jtnylaw.com/2026/08/nyc-driver-deactivation-law-blocked-uber-lyft-2026/); [The City Reporter](https://www.thecityreporter.nyc/2025/06/25/fhv-drivers-new-tlc-rules-app-lockouts/); [CalMatters, AB 1340](https://calmatters.digitaldemocracy.org/bills/ca_202520260ab1340); [Mass. AG FAQ](https://www.mass.gov/info-details/uber-and-lyft-settlement-information-and-frequently-asked-questions); [Colorado SB24-075](https://leg.colorado.gov/sites/default/files/2024a_075_signed.pdf).

The practical result: a multi-app worker in Seattle uses the city ordinance for DoorDash, Instacart and Uber Eats deactivations, and the **state** law and Driver Resource Center for Uber and Lyft rides. A Minnesota worker has strong rights for rideshare and none found for delivery. **Minnesota is the most build-ready statute**: its deadlines, evidence standard and prohibited reasons map directly onto templates. NYC support should sit behind a feature flag tied to the court rulings, because the injunction against Local Law 52 rested on a contract-impairment claim, and the suit against Local Law 34 makes the same claim. Illinois's August 2026 law (HB 5090), like California's, makes deactivation appeals a subject for union bargaining rather than a direct right ([NPR Illinois](https://www.nprillinois.org/illinois/2026-08-10/rideshare-unionization-drug-pricing-oversight-plastic-pellet-and-light-pollution-bills-become-law)).

California still matters as a **data-access** state. Uber's privacy notice says it collects "acceptance rates, cancellation rates and previous trip cancellations" and deactivation reviews ([Uber privacy notice](https://www.uber.com/us/en/privacy-notice-drivers-delivery-people/)). Its self-serve download, however, contains lifetime trips, per-trip payments, rating and 30 days of app events, and omits those records and the text of support tickets ([Uber Help](https://help.uber.com/h/3d476006-87a4-4404-ac1e-216825414e05)). A pre-filled California right-to-know request for the missing records is a cheap, high-value part of the pack. Self-serve exports from Uber and Lyft arrive in roughly 24 to 72 hours ([Princeton study guide](https://rideshare-study.cs.princeton.edu/resources/request_data_guide.pdf)). DoorDash routes Dashers through the app's Manage Account screen or privacy@doordash.com ([DoorDash Dasher Privacy Policy](https://help.doordash.com/dashers/s/privacy-policy-us?language=en_US)). What Dasher and Instacart shopper exports contain is undocumented.

## Privacy and texting rules shape the design, not feasibility

None of the privacy or messaging rules blocks the product, but several decide how it must be built.

**California (CCPA).** Shiftsure will almost certainly fall below the California Consumer Privacy Act's revenue test at launch: $26,625,000, rising to $28,488,750 on January 1, 2027 ([CPPA](https://www.cppa.ca.gov/regulations/cpi_adjustment.html)). It could still be covered with no revenue by handling the data of **100,000 California consumers** ([privacyterms.io](https://privacyterms.io/ccpa-small-business-thresholds-2026)). Once covered, processing sensitive personal information triggers a risk assessment that must be done *before* processing starts ([Morgan Lewis](https://www.morganlewis.com/pubs/2026/07/ccpa-risk-assessment-requirements-and-best-practices)). Precise location and account logins are both sensitive personal information.

**Other states and the FTC.** Maryland's privacy law limits sensitive data, including location within 1,750 feet, to what is "strictly necessary" and bans its sale even with consent ([Manatt](https://www.manatt.com/insights/newsletters/privacy-and-data-security/now-in-effect-maryland-law-raises-bar-on-sensitive-data-data-minimization-and-children-s-privacy)). The FTC's May 2026 Kochava order sets the federal baseline for location data, regardless of company size ([FTC](https://www.ftc.gov/news-events/news/press-releases/2026/05/ftc-ban-kochava-subsidiary-selling-sensitive-location-data-settle-charges-they-sold-location-data)):

- affirmative express consent before collection
- use only for a service the consumer requested
- a retention schedule with deletion
- an easy way to withdraw consent

**The design lever.** Store trip start and end points as zones coarser than the legal "precise" radius, which counsel should confirm for each state. That keeps most location data out of the sensitive category without hurting hotspot or best-time analysis.

**Health and finance laws.** Washington's My Health My Data Act carries a private right of action ([RCW 19.373](https://lawfilesext.leg.wa.gov/Law/RCWPDF/RCW%20%2019%20%20TITLE/RCW%20%2019%20.373%20%20CHAPTER/RCW%20%2019%20.373%20%20COMBINEDCHAPTER.pdf)). The evidence log should avoid structured health fields, such as an injury or medical reason for a deactivation, unless counsel clears them. Two federal finance laws stay out of reach if Shiftsure keeps to its lane:

- The Fair Credit Reporting Act (FCRA) applies only if worker data reaches lenders, landlords or insurers for eligibility decisions, which Argyle's terms also bar without a Service Order.
- The FTC Safeguards Rule (under the Gramm-Leach-Bliley Act) reaches non-banks mainly when they act as "finders" for financial products ([Federal Register](https://www.federalregister.gov/documents/2021/12/09/2021-25736/standards-for-safeguarding-customer-information)).

**Text messages.** The plan's threshold alerts are informational texts the user asked for. They need prior express consent; any promotion of a paid tier needs prior express *written* consent. The FCC's one-to-one consent rule was vacated in January 2025 ([Wiley](https://www.wiley.law/alert-UPDATE-11th-Circuit-Vacates-FCCs-One-to-One-TCPA-Consent-Rule)). Opt-outs by any reasonable means must be honored within 10 business days. The rule treating one opt-out as an opt-out from everything takes effect January 31, 2027, per secondary sources that need checking against the FCC order ([compliancehub.wiki](https://compliancehub.wiki/tcpa-2026-consent-revocation-one-to-one-rule-vacated-compliance/)).

**Text costs and registration.** Sending from a standard 10-digit number requires A2P 10DLC (the carriers' registration system for business texting) brand and campaign registration, which takes up to five business days per campaign ([Twilio Vetting FAQ](https://support.twilio.com/hc/en-us/articles/11587910480155-A2P-10DLC-Campaign-Vetting-FAQ)). Costs:

- brand registration: $4.50 to $46, one time
- campaign vetting: $15 per campaign, one time
- monthly campaign fee: about $10 for standard use
- per message: about $0.0083, plus carrier fees ([Twilio pricing](https://www.twilio.com/en-us/sms/pricing/us))

Florida and Oklahoma limit sales texts to 8 a.m. to 8 p.m. and three per 24 hours ([Goodwin](https://goodwinlaw.com/en/insights/publications/2023/02/02_28-mini-tcpa-laws-you-should-know)). Shiftsure should apply that window to all non-urgent texts nationally.

**Web push.** No US statute specifically governs browser push; the browser's permission prompt is the opt-in. Push tokens still count as personal information, and lock-screen previews should never show income, ratings or deactivation details.

**Breach exposure.** The CCPA's breach provision carries statutory damages of $107 to $799 per consumer per incident ([CPPA](https://www.cppa.ca.gov/regulations/cpi_adjustment.html)). That makes encryption at rest of uploaded exports, screenshots and Argyle tokens non-negotiable.

## What to keep, change, drop and confirm before the build

| Decision | Item | Why |
|---|---|---|
| **Keep** | Personal best-login-time per app, from the worker's own history | Data exists through downloads and Argyle; define the metric (gross or net, wait time in or out) |
| **Keep** | Standing dashboard, with screenshots as the main input | Only screenshots match the in-app numbers the platform enforces |
| **Keep** | Evidence log, SMS and push alerts | Feasible under informational-consent rules and 10DLC registration |
| **Keep** | Appeal pack for Minnesota (rideshare) and Seattle (delivery) | In force, with deadlines software can compute |
| **Change** | Argyle goes from default to opt-in, with plain disclosure of deactivation risk and a per-platform off switch | Lyft 2025 warnings; DoorDash scraping clause; *Power Ventures* |
| **Change** | "Published minimum" becomes three labels: deactivation rule, non-deactivation rule, no published number | Only DoorDash publishes deactivation numbers |
| **Change** | "Busier right now" becomes historical hour-of-week patterns (NYC and Chicago first), event and weather nudges, and incentive windows the worker enters | No lawful live source exists |
| **Change** | Add Washington State (rideshare) and Massachusetts; put NYC behind a court-status flag; turn California into company appeal plus data request | Coverage gaps and litigation in the original four |
| **Change** | Store location as coarse zones; never sell or share it | CCPA, Maryland and FTC location standards |
| **Drop** | Live per-app area demand; any automated reading of driver-app screens | No permitted source; platforms actively fight screen readers |
| **Drop** | Sharing worker earnings or standing data with lenders or other third parties | Triggers FCRA and conflicts with Argyle's terms |
| **Drop** | Google popular times and FlightAware's Personal tier | Scraping is against Google's terms; the Personal tier excludes commercial use |

**Confirm with Argyle's sandbox or sales team before the build:**

1. The `field_coverage` and `known_limitations` for Uber rides, Uber Eats, Lyft, DoorDash and Instacart: specifically rating, acceptance rate, on-time rate, rewards tier, cancelled trips, coordinates, tips and per-trip versus per-shift records.
2. Each platform's `refresh_frequency` and maximum history depth.
3. Whether Uber rides and Uber Eats are separate connections.
4. How a deactivated or held account appears: as an employment status, a connection error, or not at all.
5. Connection success rates, and how many workers fail on single sign-on or multi-factor authentication.
6. Per-connection and monthly pricing, and any minimums, for four connections per worker.
7. Whether the Data Protection Addendum allows pooled, de-identified use of data for city benchmarks and hotspot views.
8. Whether Argyle has received platform objections or cease-and-desist letters, and what it does when one arrives.

**Confirm with a lawyer:**

1. Whether steering workers to Argyle exposes them to deactivation, and Shiftsure to contract or tortious-interference claims, and how to disclose that risk.
2. Whether any worker contract clause restricts sharing exported data or screenshots.
3. Current deadlines and status for every appeal-pack jurisdiction, especially the NYC injunction motions, the scope of Seattle's enforcement limit before June 1, 2027, Washington's appeal deadlines, the Massachusetts settlement procedure, and the enacted text of Illinois's HB 5090.
4. Whether generating appeal documents crosses into unauthorized practice of law. The research did not cover this.
5. How CCPA counts consumers, which precise-location radius applies in each state, and whether the CCPA's new automated decision-making rules reach the shift plan.
6. Whether a health-related deactivation reason pulls the evidence log under Washington's My Health My Data Act.
7. How each message type is classified under the TCPA, and whether state texting limits reach purely informational alerts.
8. A 50-state breach-response plan.

## Conclusion

The research reverses the product's center of gravity. Shiftsure was planned as an earnings optimizer with a safety layer. The evidence says the safety layer is the defensible core, and specifically its legal-process half, not its metric half. Deactivation rights in Minnesota, Washington, Seattle and Massachusetts are published, have deadlines and can be computed. Platform metric floors are mostly secret and change without notice. The deepest tension in the plan is that the connection method that best fills the dashboard is the same one platforms cite when they deactivate workers. A product that sells account safety cannot make that path the default. Upload-first is the safer design, and on the evidence here it is also the better product decision.

The earn-more half becomes a scale business. Its value grows with the number of workers who contribute history, the way it did for Gridwise and Solo, and it can start credibly only where cities publish trip data. Four dates matter before launch:

- **January 1, 2027:** CCPA consumer-facing rules on automated decision-making take effect.
- **January 17, 2027:** NYC's delivery-worker law is due to take effect, unless a court blocks it first.
- **January 31, 2027:** the TCPA's opt-out-from-everything rule takes effect.
- **June 1, 2027:** Seattle's labor office gains full enforcement of its deactivation ordinance.

A build that starts now should be designed for those dates, not for today's rules.
