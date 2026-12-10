# Demand and Hotspot Data for US Gig Workers: "Best Time to Log In per App" and "Which Area Is Busier Right Now, per App"

Research date: 2026-12-10. US only. Items older than 2025 are marked with their date. Many competitor claims come from the vendors themselves and are marked as self-reported.

## 1. Do Uber, Lyft, DoorDash or Instacart expose public or partner data on demand, surge, peak pay or heat maps?

### Takeaway
No platform offers a public or partner API that gives third parties driver-side demand, surge heat maps, Peak Pay zones or busy-area data. Surge and heat-map data exists only inside each driver app. The only official surge signal I found is a rider-side Uber price-estimate field. Uber gates it behind business-development approval and bans using it for price comparisons. Lyft's public API appears to be dead. A "right now, per app, per area" view therefore cannot come from the platforms through any permitted channel.

### Cited Findings
- **Uber, rider API:** Uber's v1.2 `GET /estimates/price` returns a `surge_multiplier` (surge is active when it is above 1). Access to the v1.2 estimates endpoint requires contacting Uber Business Development. — [Uber developer docs, v1.2 estimates price](https://developer.uber.com/docs/riders/references/api/v1.2/estimates-price-get)
- Uber's older v1 request-estimate endpoint, which also exposed surge, was set for deprecation on December 10, 2022. Server tokens are being deprecated in favor of OAuth bearer tokens with scopes. — [Uber request estimate (v1)](https://developer.uber.com/docs/riders/references/api/v1/requests-estimate-post); [Uber migration steps](https://developer.uber.com/docs/riders/guides/migration-steps)
- Uber states that using the API to offer price comparisons with competing services violates its API Terms of Use. — [Uber developer docs](https://developer.uber.com/docs/riders/references/api/v1.2/estimates-price-get)
- Uber has said that "Using automation tools, apps, or bots to manipulate the Uber app or access Uber data in any way isn't allowed." — reported via [AOL/Business Insider syndication (2025)](https://www.aol.com/rideshare-drivers-apps-help-them-093602749.html)
- **Lyft:** Lyft opened its developer program in March 2016. — [The Next Web (Mar 2016)](https://thenextweb.com/news/lyft-opens-api-third-party-developers). Lyft's own Go SDK README now says the SDK "is deprecated and is no longer officially supported by Lyft." — [lyft/lyft-go-sdk on GitHub](https://github.com/lyft/lyft-go-sdk). Third-party sources say the public API was closed to new applicants or shut down around 2020. I found no official Lyft confirmation. — [Parse marketplace listing](https://parse.bot/marketplace/5830de95-6527-4164-afd7-167aae9388ae/lyft-com-api); [MMM-lyft GitHub](https://github.com/kyle-kelly/MMM-lyft)
- The legacy Lyft `/cost` endpoint returned a `primetime_percentage`. Prime Time turns on automatically "when ride requests greatly outnumber available drivers". This is from secondary documentation mirrors, not live Lyft docs. — [jentic Lyft API mirror](https://jentic.com/apis/lyft.com/lyft.md)
- **DoorDash:** Peak Pay is a time- and place-limited bonus that Dashers see in the Promotions tab. It is locked to the zone where the dash started. — [DoorDash Help: Peak Pay](https://help.doordash.com/en-us/dashers/article/peak-pay); [DoorDash Help (AU)](https://help.doordash.com/en-au/dashers/article/peak-pay)
- The Dasher app marks hotspots with a flame icon: red means high demand now, black means strong recent history. The map reportedly refreshes about every 10 minutes. When offered a zone switch, the app shows how busy the new zone is, how long it will stay busy, and any Peak Pay there. All of this is in-app only. — [Dasher blog: how to make money](https://dasher.doordash.com/en-us/blog/how-to-make-money-doordash); [Dasher blog: hotspots](https://dasher.doordash.com/en-au/blog/doordash-hotspots); [DoorDash Help: Switching Zones](https://help.doordash.com/en-nz/dashers/article/auto-switch-sp)
- DoorDash tightened the security on how drivers log in to its app, which cut off Para's access. A 2026 review says Para "no longer works with DoorDash". — [The Rideshare Guy, Para review](https://therideshareguy.com/para-app-tipping/)

### Inferences
- The only "platform truth" a third party can lawfully get is what the worker can see and export themselves: their own trip and earnings history. Section 2 covers how competitors obtain it.
- Real-time "which area has more orders right now, per app" cannot be built from platform data without screen-reading or credentialed access to the driver apps. Both are excluded by this product's constraints and are against platform terms (see Section 2).
- Uber's `surge_multiplier` is rider-side, gated by business development, and barred from comparison use. It is not a viable feed for a multi-app worker tool.

### Gaps
- I found no evidence of any DoorDash or Instacart public or partner API exposing driver-side demand, Peak Pay or hotspot data. The DoorDash Drive API (merchant delivery dispatch) was not researched in depth. I found nothing at all on Instacart shopper "busy" data. Absence of evidence is not proof, but no such programs surfaced.
- I could not confirm the current (late 2026) live status of the Uber v1.2 estimates endpoint or the Lyft API. Both docs pages are undated.
- I did not check whether Uber's driver-side API (developer.uber.com "drivers" docs) still exists or is open.

## 2. How do competitors get this data (Gridwise, Solo, Para, Maxymo, Mystro, GigU, others), and how many users did they need?

### Takeaway
Competitors fall into two camps:
- **Analytics apps (Gridwise, Solo):** pool earnings history that users sync by linking their gig accounts with credentials, then layer public context (events, flights, weather) on top. They give "best times" and area insights, not live per-app surge.
- **Offer-assistant apps (Maxymo, Mystro, GigU, Para on Android):** read offers on-device via Android accessibility services or screen capture, and some auto-accept or auto-decline. Uber and Lyft are actively fighting them.

Both camps rely on credential-based or screen-reading access, which this product's constraints exclude. Gridwise and Solo reached their pooled-data scale with roughly 150k to 1M+ users (self-reported).

### Cited Findings
**Gridwise**
- **Features:** best hours and days to work in your city; best neighborhoods "across all your apps"; trends in pay and demand across neighborhoods, times and companies; upcoming concerts, games and flight arrivals; alerts on weather, local events and "surge opportunities"; "Learn from top performers". The page does not name its data vendors. — [Gridwise features](https://gridwise.io/features)
- **Scale (self-reported):** "1M+ gig workers", "$11B in earnings", "1B+ tasks tracked", "11B+ miles". — [Gridwise features](https://gridwise.io/features)
- Gridwise says it anonymously gathers earnings data from drivers to show local hotspots. "When to Drive" in the Insights tab shows the best times from local and nationwide data. Plus subscribers can filter by Morning, Afternoon, Evening or Night. Event and airport insights and alerts are included. — [Gridwise Help Center](https://help.gridwise.io/hc/en-us/articles/4405079814679); [Know when to drive with Gridwise](https://gridwise.io/know-when-to-drive-with-gridwise)
- **Data intake:** users link work accounts and past earnings sync automatically. Basic plans import only up to the link date, while Plus gets daily updates. Gridwise reports "Auth Required" and "Expired Credentials" errors and advises using driver-app login credentials. It warns users they may get a "new location" security email from the platform during linking. This confirms credential-based account access. — [Gridwise: How to Fix Account Sync Errors](https://help.gridwise.io/hc/en-us/articles/360056867433-How-to-Fix-Account-Sync-Errors); [Gridwise Help Center](https://help.gridwise.io/hc/en-us/articles/360052645633)
- Argyle, a credential-based gig income connector, works with Gridwise to automate earnings and performance tracking. — [The Rideshare Guy: Why Argyle is important](https://therideshareguy.com/why-argyle-is-important-for-rideshare-and-delivery-drivers/)
- **CMU partnership (May 10, 2019):** Carnegie Mellon and Gridwise built a Pittsburgh model combining Gridwise ridesharing data with parking, traffic incidents, bus ridership, social media and weather/event signals. It predicts where and when demand will spike up to two hours ahead. No accuracy metrics were published. About 15% of Pittsburgh rideshare drivers used Gridwise at grant time, and "the majority" did later. The claim of up to 40% profit gain is unsubstantiated. — [CMU News (2019)](https://www.cmu.edu/news/stories/archives/2019/may/rideshare-predictions.html)

**Solo**
- **Forecasting:** Solo predicts hourly earnings per job and time slot from anonymized community data. "As these predictions reach a certain level of reliability we then guarantee them." Guarantees cost $0.40 per one-hour credit, and Solo pays any shortfall weekly. — [Solo FAQ](https://worksolo.com/faq)
- **Supported platforms:** DoorDash, Uber Eats, Grubhub, Uber, Lyft, Shipt, Roadie, Instacart, Amazon Flex, Spark and Favor (plus GoPuff for the guarantee). Users link accounts with platform login credentials. — [Solo FAQ](https://worksolo.com/faq)
- **Guarantee conditions:** location tracking on, app running in the background, a saved schedule, staying online for most requests, and averaging at least one job per scheduled hour. — [Solo FAQ](https://worksolo.com/faq)
- **Scale over time (self-reported):** in 2023, "$2 billion in earnings data from over 150,000 workers". Current marketing says $7B+ in gig earnings across 150+ metros. The 2023 guarantee price was cited as 25 cents per credit, versus $0.40 now. — [TechXplore (Jul 2023)](https://techxplore.com/news/2023-07-app-california-gig-workers-money.amp); [TechTimes (Jul 2023)](https://www.techtimes.com/articles/293800/20230714/gig-worker-app-predictive-earnings-income-guarantees.htm); [Solo FAQ](https://worksolo.com/faq)
- The model also accounts for anticipated events. No model features, accuracy or validation are published. — [TechXplore (2023)](https://techxplore.com/news/2023-07-app-california-gig-workers-money.amp)
- Solo claims Smart Schedule users earn "up to 40% more per hour" (e.g., "up to $360/month" in Seattle), with no methodology given. — [Solo FAQ](https://worksolo.com/faq)

**Offer-assistant / automation apps (Maxymo, Mystro, GigU, Para, Giga Driver)**
- **Maxymo:** its Play listing says it uses the accessibility service to interact with driver apps automatically, "pressing buttons to take them online/offline & by switching between applications to accept or decline offers". — [AppBrain listing for Maxymo](https://www.appbrain.com/app/maxymo-the-gig-driver-app/com.tech.gm.pegasusdriver)
- **Giga Driver:** says it uses Android's Accessibility service and on-screen capture during a shift only to read offer cards, and never taps, accepts or declines. — [Google Play: Giga Driver](https://play.google.com/store/apps/details?id=app.gigadriver)
- **The Hustle (Jul 28, 2025) on Mystro, Maxymo and GigU:**
  - The apps use phone accessibility features to read the screen, combine Uber and Lyft offers into one view, and auto-accept or reject by filters. They cost about $5–$19/month.
  - Uber and Lyft say they violate terms of service. Some Lyft drivers were warned of possible deactivation.
  - Uber Brazil sued GigU unsuccessfully. GigU launched in the US in May 2025.
  - No user counts were given.
  - Source: [The Hustle (Jul 2025)](https://thehustle.co/news/the-third-party-apps-uber-and-lyft-are-trying-to-kill)
- **Mystro:** its App Store listing still advertises automation for Uber, Lyft, Uber Eats and DoorDash. One user review reports being logged out of all platforms after an update. — [Mystro App Store listing](https://apps.apple.com/us/app/mystro-driver/id1524407919)
- **Google Play accessibility policy:** use of the AccessibilityService API is allowed. Apps that are not accessibility tools must file an accessibility declaration in Play Console and meet prominent-disclosure and consent requirements. — [Google Play Console Help: AccessibilityService API policy](https://support.google.com/googleplay/android-developer/answer/10964491)
- **Para and DoorDash:** DoorDash tightened login security, cutting Para off. Para still works with the other major gig apps. — [The Rideshare Guy, Para review (2026)](https://therideshareguy.com/para-app-tipping/)

### Inferences
- The "best times" products work because of pooled historical earnings from hundreds of thousands of linked accounts. Their "surge opportunities" alerts most likely come from pooled recent trips plus public event and weather signals, not a platform feed. Neither company documents this, so it is inference.
- Without credential linking or accessibility screen-reading, a new product must get worker history some other way: worker-initiated data exports, manual entry, or uploaded statements and screenshots. That limits coverage and freshness compared with Gridwise and Solo.
- Real-time per-app busy-area views in competitors appear to come from on-device screen-reading (live offers seen by many users) or from pooled recent trip syncs. Both are outside this product's permitted methods.

### Gaps
- No competitor publishes the minimum users per city behind its area-level insights, its model accuracy, or its data vendors for events and flights.
- I could not verify Para's current technical method on Android or its user count. Rideshare Guy and Driver Utility Helper were not researched in detail. Stride was not researched. It is primarily a mileage and tax tracker as far as I know, but that is unverified here.
- Mystro's operating status in late 2026 is unconfirmed.

## 3. Public proxy data (events, flights, weather, restaurant busyness, city open data): what can it predict, and how well?

### Takeaway
Public data can support a credible historical "best hours per area" baseline for rideshare, plus event, airport and weather nudges. It cannot tell a worker which app is busier right now, and it says almost nothing about delivery or grocery demand by app.
- **Chicago TNP and NYC TLC HVFHV:** trip-level open data from the cities. These are the strongest rideshare sources, but they are city-specific and published with a lag.
- **Events (PredictHQ and others):** vendor-reported forecast gains of roughly 6–30%, none independently verified.
- **Flights:** FlightAware's Personal tier excludes commercial use.
- **Google popular times:** not available via the official API; only scraping, which violates Google's ToS.

### Cited Findings
**Chicago TNP trips (Uber, Lyft, Via)**
- Published in editions 2018–2022, 2023–2024 and 2025–. Start and end times are rounded to the nearest 15 minutes. Pickup and dropoff are given by census tract, with tracts suppressed in some cases. Fares are rounded to the nearest $2.50 and tips to the nearest $1.00. Driver names are not included. — [data.gov: TNP Trips (2025-)](https://catalog.data.gov/dataset/transportation-network-providers-trips-2025); [data.gov: TNP Trips (2018-2022)](https://catalog.data.gov/dataset/transportation-network-providers-trips-2018-2022)
- Geographies with fewer than 3 trips in a given time period are further aggregated. The City runs a privacy review and masks certain elements. — [City of Chicago press release (Apr 2019)](https://www.chicago.gov/city/en/depts/mayor/press_room/press_releases/2019/april/TransportationNetworkProviderData.html)

**NYC TLC High-Volume FHV (HVFHV) trip records**
- Covers bases dispatching more than 10,000 trips per day (Uber, Lyft, Via, Juno). Published as a separate, more detailed dataset since 2019. Fields include the high-volume license number (which identifies the company), pickup and dropoff date and time, and taxi-zone location IDs. — [NYC TLC Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page); [NYC TLC FHV Trip Record Data](https://www.nyc.gov/site/tlc/about/fhv-trip-record-data.page)
- Driver pay rules require Uber and Lyft to submit driver pay, passenger fare, working time and distance data. TLC cannot guarantee base-submitted data accuracy. A `cbd_congestion_fee` column was added from 2025. — [NYC TLC Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page); [NYC TLC Driver Pay for Bases](https://www.nyc.gov/site/tlc/about/driver-pay-bases.page); [HVFHS data dictionary](https://www.nyc.gov/assets/tlc/downloads/pdf/data_dictionary_trip_records_hvfhs.pdf)

**Events data (PredictHQ)**
- No independent peer-reviewed evaluation of PredictHQ's rideshare forecasting surfaced. All accuracy figures below are vendor-reported:
  - A "global mobility platform" customer reports a 10–15% performance uplift across event-driven demand spikes. — [PredictHQ customer story](https://cf-origin.predicthq.com/customers/global-mobility-platform)
  - Food-delivery customer Favor reports up to a 6% MAPE improvement. — [PredictHQ: Favor](https://www.predicthq.com/customers/favor)
  - PredictHQ claims at least a 10% improvement in forecast accuracy. — [PredictHQ ride-sharing page](https://www.predicthq.com/events/ride-sharing-apps)
  - PredictHQ's Forecasts product claims up to 30%. — [PredictHQ blog: Introducing Forecasts](https://www.predicthq.com/blog/introducing-forecasts-closing-the-loop-on-event-driven-predictions)
  - An executive claimed 25–32%. — [PYMNTS](https://www.pymnts.com/?p=784096)

**Flight data (FlightAware AeroAPI)**
- The Personal tier has no monthly minimum, about $5/month of free usage and a rate limit of 10 result sets per minute. Pricing is per result set of 15 records. Personal covers personal, academic and recreational use only. Commercial or business-to-consumer use requires the Standard tier. FlightAware lists prices "as low as $0.002 per query". — [FlightAware AeroAPI](https://flightaware.com/commercial/aeroapi/); [AeroAPI Personal License (Jul 2026)](https://www.flightaware.com/commercial/aeroapi/AeroAPI_Personal_License_Jul2026_v2.pdf); [FlightAware APIs](https://flightaware.com/commercial/data)

**Google popular times**
- Not exposed through the official Places API. Open-source libraries scrape it from Maps accessibility labels and warn this may violate Google ToS clause 10.1(b). — [populartimes (GitHub)](https://github.com/m-wrzr/populartimes); [busy-hours (GitHub)](https://github.com/grabber/busy-hours)
- Google derives popular times from aggregated, anonymized data from users who opted in to Location History (now Timeline). The data appears only where visit data is sufficient. — [Google Business Profile Help](https://support.google.com/business/answer/6263531?hl=en); [Google Maps Help: busy areas](https://support.google.com/maps/answer/11323117?hl=en)

**Weather and demand research**
- Chicago studies merge city ridesourcing data with weather. One NSF-hosted analysis found a trip cluster occurring mainly in adverse weather such as rain. — [NSF PAR paper](https://par.nsf.gov/servlets/purl/10136258)
- A Cornell thesis estimates weather effects on Chicago travel, including ride-hailing. — [Cornell eCommons thesis](https://ecommons.cornell.edu/server/api/core/bitstreams/39f16028-06da-4d30-8704-c2ece917860f/content)
- A Chicago deep-learning demand-prediction paper treats weather as an exogenous driver. — [arXiv 2303.05698](https://arxiv.org/pdf/2303.05698)
- A 2026 benchmark (RideBench) reports that ride-hailing demand "rises substantially as weather disturbances strengthen". This comes from a search snippet; I did not read the full paper. — [arXiv 2610.11164 (RideBench)](https://arxiv.org/pdf/2610.11164)

### Inferences
- **Feasible baseline:** for Chicago and NYC, rideshare demand by hour-of-week by zone or tract can be built from open data. NYC also covers Uber vs. Lyft via the license number. That supports "best hours to be online for rideshare" and "historically busy zones at this hour" with good statistical confidence. Most other US metros lack comparable trip-level open data, so national coverage would depend on pooled worker data.
- **Fields I recall but did not verify:** the HVFHV data dictionary includes `request_datetime`, `pickup_datetime`, `PULocationID`, `base_passenger_fare`, `tips` and `driver_pay`. This is from training knowledge, not fetched this session. Verify in the linked data dictionary. If correct, NYC is the one US source where per-company driver pay by hour and zone is publicly measurable.
- **Lag:** open trip data is published with a delay (often monthly or longer; exact lag not verified here). It supports historical patterns, not "right now".
- **Events, flights and weather:** these are reasonable inputs for short-horizon nudges such as "concert lets out at 10:30 pm near X" or "rain expected → rideshare demand up". The evidence for improvement is vendor-reported (about 6–30%) or academic without per-app breakdown. None of these sources distinguishes Uber from Lyft, or DoorDash from Instacart.
- **Restaurant density:** a static restaurant-density layer (e.g., from licensed POI data) could proxy delivery hotspots. Live busyness from Google requires ToS-violating scraping, so it is excluded.

### Gaps
- Not researched this session: NWS API terms (generally free, US government), OpenWeather pricing, Ticketmaster Discovery and SeatGeek API terms, OpenSky commercial-use terms, and Seattle or other city TNC datasets.
- I found no public dataset for food delivery or grocery demand (DoorDash, Instacart) by area and time in the US.
- I found no independent, peer-reviewed accuracy figure for events-based rideshare demand prediction.

## 4. Pooled worker data: how much does a single worker's history, or a city-level pool, need for "best times" and area views?

### Takeaway
I found no published study or competitor statement giving minimum sample sizes, either per worker for personal "best times" or per city for pooled area-level demand. What is documented: competitors that do this operate at large pooled scale (Solo had 150k workers in 2023; Gridwise claims 1M+). Solo only "guarantees" predictions once they "reach a certain level of reliability", which implies a reliability threshold it does not disclose. Any numbers below are inference, not sourced fact.

### Cited Findings
- Solo guarantees hourly predictions only once they "reach a certain level of reliability". The guarantee is offered only in select metros. — [Solo FAQ](https://worksolo.com/faq)
- Solo's 2023 base was about 150,000 workers and $2B in earnings data nationwide. — [TechXplore (Jul 2023)](https://techxplore.com/news/2023-07-app-california-gig-workers-money.amp)
- Gridwise reports 1M+ users and 1B+ tasks tracked. — [Gridwise features](https://gridwise.io/features)
- In Pittsburgh (2019), Gridwise had about 15% of local rideshare drivers when its CMU demand model began, and later "the majority". — [CMU News (2019)](https://www.cmu.edu/news/stories/archives/2019/may/rideshare-predictions.html)
- Chicago's open data aggregates geographies with fewer than 3 trips per period for privacy. This is a relevant benchmark for k-anonymity thresholds in any pooled area view. — [City of Chicago (2019)](https://www.chicago.gov/city/en/depts/mayor/press_room/press_releases/2019/april/TransportationNetworkProviderData.html)

### Inferences (not sourced; reasoning only)
- **Personal best times:** a worker's own history only measures hours they actually worked, so there is selection bias. A part-timer with, say, 4–8 weeks of history will have many hour-of-week cells with zero or one observation. A practical approach blends the worker's own earnings per hour with a prior (public open data where available, or a pooled cohort), and shows per-app comparisons only where the worker has multiple sessions on each app in that slot.
- **Pooled area views:**
  - Reliability depends on observations per area-hour cell, not raw user counts. Using coarse geography (city zones or ZIPs rather than tracts) and weekly hour-of-week patterns needs far fewer users than live, sub-zone, per-app "right now" views.
  - Privacy aggregation (e.g., a minimum of 3 or more trips or workers per cell, as Chicago uses) also sets a floor.
  - The competitor scale above (tens of thousands of workers per large metro) suggests live per-app area views need very large local penetration, as in Pittsburgh's "majority of drivers" example.

### Gaps
- No source found on minimum per-worker history length or per-city user counts for reliable gig earnings forecasts. Validating this would require a simulation on real data (e.g., subsampling NYC HVFHV data to estimate cell variance).
- The Wharton "GigFitter" report on rideshare scheduling recommendations may address this, but I could not extract its text. — [GigFitter Final Report (2020)](https://fisher.wharton.upenn.edu/wp-content/uploads/2020/09/GigFitter-Final-Report.pdf)

## 5. Academic and industry studies on multi-apping, earnings per hour by time of day, and demand prediction

### Takeaway
Research confirms three things:
- Multi-apping is common: about two-thirds of drivers on one partner platform multihome more often than not.
- Driver behavior is highly sensitive to scheduled pay-rate changes.
- Labor supply and earnings vary systematically by hour and day.

However, no study I found gives earnings per hour by time of day broken out per app for multi-apping workers. Hourly earnings estimates vary widely by method and are often industry-funded.

### Cited Findings
- **Multihoming (Boston University Platform Strategy Symposium, 2025):** 66.59% of drivers on the partner platform multihome "more often than not". Multihoming peaks around the scheduled times when dynamic pay rates change, because workers are highly sensitive to short-term pay. Full text could not be fetched (HTTP 403). — [PlatStrat2025 paper 165](https://questromworld.bu.edu/platformstrategy/wp-content/uploads/sites/49/2025/07/PlatStrat2025_paper_165.pdf)
- **Uber labor supply (NBER w23296):** using Uber data, the paper studies how labor supply elasticities and reservation wages vary across days and hours. It finds systematic heterogeneity across drivers and within a driver over time. — [NBER w23296](https://www.nber.org/system/files/working_papers/w23296/w23296.pdf)
- **Flexibility value (NBER):** Uber drivers earn more than twice the surplus they would in less flexible arrangements. — [NBER w23296](https://www.nber.org/system/files/working_papers/w23296/w23296.pdf)
- **Seattle (Cornell ILR, 2020, funded by Uber and Lyft):**
  - The median hourly figure depends on method: $17.40/hr counting full-time drivers and all wait time, versus $23.25/hr counting all drivers and only pre-ride time.
  - The typical driver spends about 28% of time waiting for a request.
  - Source: [Cornell ILR Seattle report (2020)](https://ecommons.cornell.edu/bitstream/handle/1813/74305/Cornell_Seattle_Uber_Lyft_Project_Report____Final_Version__JDD_accessibility_edits__7_14_2020.pdf); [Cornell Chronicle](https://news.cornell.edu/node/319632)
- **Net earnings from Gridwise data (UC Berkeley / eScholarship, 2022 dollars):** median net hourly earnings for passenger drivers, after expenses and excluding tips, were $5.93 in California and $0.48 in other metros. This is an academic use of pooled app data. — [eScholarship paper](https://escholarship.org/content/qt91m253q8/qt91m253q8.pdf)
- **NYC HVFHV analysis (UCLA Labor Center):** a study of driver pay and working time using TLC high-volume data. — [UCLA IRLE](https://irle.ucla.edu/publication/analysis-of-high-volume-for-hire-vehicle-data-for-new-york-city/)
- **Gridwise data analyses:** Gridwise publishes analyses of the most profitable times to drive and city peak-hour guides (Chicago, DC, Pittsburgh). These are marketing content; the DC guide cites a 3–6 pm window. — [Gridwise: most profitable time to drive](https://gridwise.io/blog/a-data-driven-analysis-of-the-most-profitable-time-to-drive); [Gridwise: DC peak times](https://gridwise.io/blog/popular-pickup-times-hotspots-dc)

### Inferences
- The finding that multihoming spikes around pay-rate changes suggests a product feature: alert workers to scheduled incentive windows. Note the constraint that platform incentive data is visible only to the worker in-app (see Section 1), so the worker would need to enter it.
- Large disagreement in hourly-earnings estimates (about $0.48 to $23 per hour depending on method and expenses) means any "best time" recommendation must define its metric explicitly: gross vs. net, and whether wait time is included.

### Gaps
- No study found that measures per-app earnings per hour by hour-of-day for multi-appers, or for delivery and grocery (DoorDash, Instacart) specifically.
- Full text of the BU multihoming paper (partner platform identity, sample size, period) could not be retrieved.
