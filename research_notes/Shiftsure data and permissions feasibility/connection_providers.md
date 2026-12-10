# Consumer-permissioned gig-platform data connection providers (Argyle, Pinwheel, Truv, Atomic, Plaid Income, others): coverage of Uber, Lyft, DoorDash and Instacart

Research date: 2026-12-10. Sources are Argyle's current public docs and OpenAPI specs (docs.argyle.com, fetched December 2026), Argyle's Open Payroll Customer Terms (last updated October 1, 2026), competitor docs, and news/secondary sites. Argyle's API-reference HTML pages render poorly for fetch tools, so the field lists below come from Argyle's published OpenAPI YAML files (e.g. https://docs.argyle.com/openAPI/ratings.yaml, /gigs.yaml, /accounts.yaml, /identities.yaml, /items.yaml), which are the source of the reference pages.

**Overarching caveat:** Argyle's public docs describe what fields *exist* in the schema. They do **not** publish which fields are populated for Uber, Lyft, DoorDash or Instacart. Argyle exposes that per-platform information through the authenticated Items API (`field_coverage`) and Console. I found no public per-platform coverage table. Every "populated for platform X" question below is therefore **unconfirmed without an API key, sandbox or sales call**.

## Argyle: Ratings, Gigs, Profile/Account fields and per-platform population

### Takeaway
Argyle has the richest documented gig schema of any provider found. Ratings has `rating`, `acceptance_rate`, `ontime_rate`, `achievements`, and `rewards` (with tier). Gigs has trip-level start/end times, coordinates and addresses, distance, duration, status, type, a full earnings breakdown (pay, tips, bonus, fees, customer price), per-stop task events, surge/pool/service-type flags, and per-hour/per-mile rates. The schema has no cancellation-rate or completion-rate field, but individual gigs carry `status: cancelled` and `cancel_at`, so a cancellation count could in principle be derived. Account connection status and refresh status are in Accounts. Employment status (active/inactive/terminated) is in Identities. Which of these fields are filled for each of the four platforms is not public.

### Cited Findings
**Ratings object (documented fields)** — [Argyle ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml); [Ratings reference](https://docs.argyle.com/api-reference/ratings)
- Endpoint description: "Achievement and task summary details for gig employments." Endpoints: retrieve a rating, list all ratings (filter by account or user, up to 200 per page). — [Argyle API reference index](https://docs.argyle.com/api-reference/llms.txt)
- `rating` (string): "A normalized average of the user's ratings between 0 and 5. Overall average, as payroll system do not typically provide ratings information for individual events." Two decimal places. — [ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)
- `acceptance_rate` (string): "Percent of the time the user accepts a task. Decimal between 0 and 1." — [ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)
- `ontime_rate` (string): "Percent of the time the user completes a task on time. Decimal between 0 and 1." — [ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)
- `achievements` (array of objects): "Individual ratings or achievement information, sorted into relevant key:value pairs. Varies by gig platform." The example items have `count`, `label` (e.g. `excellent_service`, `great_amenities`), `points`, `metadata`, `badge_url` and `description`. — [ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)
- `rewards` (array): `program_name`, `tier` (e.g. "Elite"), `valid_through`, and `points` ("Points earned in the current rewards period"). Usable for Uber Pro or Dasher-style tier status *if populated*. — [ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)
- Other fields: `id`, `account`, `employer`, `created_at`, `updated_at`, and `metadata` ("Additional, non-categorized information"). The schema has **no** `cancellation_rate` or `completion_rate` field. A platform-specific rate might appear inside `achievements` or `metadata`, but that is not documented. — [ratings.yaml](https://docs.argyle.com/openAPI/ratings.yaml)
- Webhooks `ratings.added` and `ratings.updated` exist. — [Argyle API reference index](https://docs.argyle.com/api-reference/llms.txt)
- Argyle's gig vertical guide says "Vehicles and Ratings: available only when the connected source provides them" and "Resource availability and history vary by source." — [Argyle Gig and workforce guide](https://docs.argyle.com/verticals/gig-and-workforce.md)

**Gigs object (documented fields)** — [Argyle gigs.yaml](https://docs.argyle.com/openAPI/gigs.yaml)
- Identity and status fields: `id`, `account`, `employer`, `employment`, `created_at`, `updated_at`.
  - `status` is one of `scheduled`, `in_progress`, `completed` or `cancelled`.
  - `type` is one of `delivery`, `rideshare`, `hourly` or `services`.
  - `task_count`: when it is greater than 1, the gig holds aggregated values and per-task detail is in `task_details`.
- Times: `start_datetime` and `end_datetime`. The `all_datetimes` object has `request_at`, `accept_at`, `pickup_at`, `dropoff_at`, `cancel_at`, `shift_start`, `shift_end`, and `breaks[]` (each with `break_start` and `break_end`). Also `duration` (seconds) and `timezone` (IANA).
- `earning_type` is one of `offer`, `work`, `incentive`, `adjustment` or `other`. This means incentives and adjustments arrive as separate gig records.
- Location: `start_location` and `end_location`, each with `lat`, `lng` and `formatted_address`.
- `task_details.events[]` holds `order_id`, `sequence`, `type` (`request`, `accept`, `pickup`, `dropoff`, `other`, `cancel`), `name` (the pickup establishment, e.g. restaurant name; "Primarily available for delivery platforms"), `formatted_address`, `lat`, `lng` and `datetime`.
- `task_details.orders[]` holds a per-order `income` breakdown. `order_id` links an event to its order "Only available if the underlying gig platform provides a clear link between events and their associated orders."
- `distance` (string, 2 decimal places) and `distance_unit` (example: miles).
- `circumstances`: "Metadata specific to the gig platform, such as whether the assignment occurred during peak hours." The example shows `is_pool`, `is_rush`, `is_surge`, `service_type` (e.g. "Comfort Ride") and `position`.
- `income` object:
  - `currency`
  - `total_charge` (total charged to the customer)
  - `customer_price` (excluding fees and tips)
  - `fees` ("Fees charged to the gig employee by the gig platform")
  - `total` (= pay + tips + bonus + other)
  - `pay`, `tips`, `bonus` and `other`
- `income_rates` (example: `hour`, `mile`).
- `metadata`: the example shows a withholding-tax line item under `income.other`.
- Webhooks: `gigs.added`, `gigs.updated`, `gigs.removed`, `gigs.partially_synced` and `gigs.fully_synced`. — [Argyle API reference index](https://docs.argyle.com/api-reference/llms.txt)
- Argyle also has Shifts (with partially/fully synced webhooks) and Vehicles (`vehicles.added`, `vehicles.updated`, `vehicles.removed`) resources for gig accounts. — [Argyle API reference index](https://docs.argyle.com/api-reference/llms.txt)

**Account and profile status**
- Argyle has no "Profiles" resource in the current API. The profile equivalent is **Identities** ("Profile and employment information"). — [Argyle API reference index](https://docs.argyle.com/api-reference/llms.txt)
- `identities.employment_status` is one of `active`, `inactive` or `terminated`, with `termination_date` and `termination_reason`. The docs note: "Definitions of `inactive` and `terminated` vary by Item and can overlap. `inactive` typically indicates the employee left voluntarily, is on leave, or has not been active for a certain period of time. `terminated` typically indicates the employee is no longer employed. Specific reasons for termination, if available, are returned in the `termination_reason` field." — [Argyle identities.yaml](https://docs.argyle.com/openAPI/identities.yaml)
- The **Accounts** object describes the *connection*, not the gig-platform standing of the worker. It has:
  - `scanned_at`
  - `connection.status` (e.g. `connected`, `connecting`) and `connection.error_code`
  - per-resource `availability.*.status` (e.g. `synced`, `in_progress`)
  - `ongoing_refresh.status` (`enabled`, `disabled`, `idle`)

  Its webhooks are `accounts.added`, `accounts.updated`, `accounts.removed`, `accounts.connected` and `accounts.failed`. — [Argyle accounts.yaml](https://docs.argyle.com/openAPI/accounts.yaml); [API reference index](https://docs.argyle.com/api-reference/llms.txt)
- **Per-platform field coverage is published only via the Items API.** Each Item (payroll or gig platform) returns `features.field_coverage` with `supported: true/false` per field, plus `known_limitations`, `status` (`healthy`, `issues`, `unavailable`), `mapping_status` (`verified`, `mapped`), and `features.data_retrieval.refresh_frequency` (example: `5h`). — [Argyle items.yaml](https://docs.argyle.com/openAPI/items.yaml)
- An unauthenticated call to `api.argyle.com/v2/items` returned HTTP 401 (tested 2026-12-10), so per-platform coverage could not be read publicly. — direct test against https://api.argyle.com/v2/items
- **Platform coverage at the brand level is attested** but old or secondary:
  - Argyle's Series A announcement (Bain Capital Ventures, about 2021) lists work marketplaces "Uber, TaskRabbit, DoorDash, Wonolo, Instacart". — [Bain Capital Ventures](https://baincapitalventures.com/insight/bcv-leads-20-million-series-a-in-argyle-modern-api-for-income-and-employment-verification/)
  - The Rideshare Guy's review of Argyle's consumer "Verify" product says coverage includes Uber, DoorDash, Instacart and Lyft. It is undated in the snippet and likely about 2021–2022. — [The Rideshare Guy](https://therideshareguy.com/argyle-verify-review/)

### Inferences
- If Argyle populates Ratings for a platform, `acceptance_rate` plus `rating` plus `rewards.tier` would cover most "standing" metrics a multi-app worker cares about. Cancellation and completion rate would have to be derived by counting `status=cancelled` gigs or `cancel` events, and only if the platform exposes cancelled trips in its history. That is plausible for Uber and Lyft trip histories but unknown for DoorDash and Instacart.
- These platforms publish acceptance and cancellation rates differently: DoorDash shows acceptance and completion rate, Uber shows acceptance and cancellation rate, Instacart uses a "reliability" score, and Lyft shows acceptance and cancellation rate. Argyle's normalized schema has a slot only for acceptance and on-time, so platform-specific metrics most likely go into `achievements` or `metadata`, if they are captured at all. This needs sandbox verification.
- The example gig in the spec combines a multi-pickup delivery ("Healthy Snacks", "Gourmet Desserts") with rideshare-style `circumstances` (`service_type: Comfort Ride`, `is_surge`). The example is synthetic ("GigAndGo") and shows nothing about real-platform population.
- DoorDash may be aggregated rather than per-delivery. A UC Berkeley study using Gridwise (a different aggregator) data found "DoorDash records came in aggregated at the shift level" and excluded DoorDash from trip-level earnings — [UC Berkeley Labor Center appendix, 2024](https://laborcenter.berkeley.edu/wp-content/uploads/2024/05/Appendix-Adjustments-to-the-Gridwise-Data.pdf). This is weak, indirect evidence that DoorDash trip-level data from account scraping may be coarser than Uber's. It is not evidence about Argyle specifically.

### Gaps
- No public source confirms which Ratings fields (rating, acceptance_rate, ontime_rate, achievements, rewards) are populated for Uber driver, Uber Eats, Lyft, DoorDash or Instacart. This requires reading `field_coverage` from the Items API with an API key, or asking Argyle sales or solutions engineering.
- No public source confirms whether Gigs returns cancelled trips, coordinates, distance or tips for each of the four platforms. The same Items API check applies.
- I could not confirm whether Uber driver and Uber Eats courier are separate Items or one Uber Item with mixed `type`.
- I found no documented field that reflects a gig-platform account *deactivation or hold*. Whether a deactivated Uber or DoorDash account surfaces as `employment_status=inactive/terminated`, as a connection error, or not at all is unconfirmed.

## Argyle: refresh frequency, webhooks, historical depth, web SDK

### Takeaway
Refresh frequency is per Item (per platform), exposed as `refresh_frequency`. The schema example shows "5h", but the four platforms' actual values are not public. Refresh continues for as long as the platform lets the connection stay active. A full webhook set exists for gigs, ratings, accounts, shifts and vehicles. Historical depth is "all available records", which varies by source, with configurable partial-sync windows. Argyle Link runs in a desktop or mobile web browser via the Web SDK.

### Cited Findings
- "Ongoing refresh continues for as long as the connected payroll system allows the connection to remain active." "The refresh schedule depends on the Item and how its payroll system publishes new information. Use the Item's `features.data_retrieval.refresh_frequency` value for the current documented interval instead of assuming one schedule for every connected account." — [Argyle Ongoing Refresh](https://docs.argyle.com/overview/ongoing-refresh.md)
- The Item schema example shows `refresh_frequency: 5h`. This is illustrative only, not a value for any specific platform. — [Argyle items.yaml](https://docs.argyle.com/openAPI/items.yaml)
- Webhooks:
  - Gigs: `gigs.added`, `gigs.updated`, `gigs.removed`, `gigs.partially_synced`, `gigs.fully_synced`
  - Ratings: `ratings.added`, `ratings.updated`
  - Accounts: `accounts.added`, `accounts.updated`, `accounts.removed`, `accounts.connected`, `accounts.failed`
  - Shifts and vehicles each have their own equivalents
  - `users.fully_synced`

  — [Argyle API reference index](https://docs.argyle.com/api-reference/llms.txt); [Gig and workforce guide](https://docs.argyle.com/verticals/gig-and-workforce.md)
- The guide recommends subscribing to `accounts.updated` with `config.include_resource = true` to track connection status, and `accounts.removed` to track disconnections. When the worker must re-authenticate, return them to "Reconnect an Account." — [Argyle Gig and workforce guide](https://docs.argyle.com/verticals/gig-and-workforce.md)
- Initial delivery and history:
  - "`gigs.partially_synced` and `shifts.partially_synced` indicate that records are available through a configured number of days for a newly connected account". Fully-synced events "cover all available records for a resource."
  - "Do not wait for complete account history when a recent window is sufficient."
  - For paystubs, `config.days_synced` defaults to 30 days.

  — [Gig and workforce guide](https://docs.argyle.com/verticals/gig-and-workforce.md); [Data delivery](https://docs.argyle.com/overview/data-delivery.md)
- "Person, employment, and other information that changes less frequently is generally available first." "Do not treat the first `.added` event as confirmation that every field or historical record is available." — [Argyle Data delivery](https://docs.argyle.com/overview/data-delivery.md)
- Web SDK: "Use the Web SDK when Link should run inside your browser application. The Web SDK supports callbacks and frontend control over when Link opens and closes."
  - Hosted Link and `connectUrl` options also exist.
  - User tokens and session links expire after one hour.
  - Webviews must enable `localStorage` and DOM storage.
  - CSP must allow `connect-src https://*.argyle.com https://storage.googleapis.com`.

  — [Argyle Web SDK](https://docs.argyle.com/link/initialization/web.md)
- Link supports "direct login when the platform is already known", which lets the app deep-link the worker straight to the Uber or DoorDash login. Each platform the worker uses is a separate account to "store and monitor". — [Gig and workforce guide](https://docs.argyle.com/verticals/gig-and-workforce.md)
- Ongoing refresh can be disabled per account (`/v2/accounts/{id}/disable-ongoing-refresh`). If it is re-enabled, "The account will be billed as a new account connection." — [Argyle accounts.yaml](https://docs.argyle.com/openAPI/accounts.yaml)

### Inferences
- A worker-facing multi-app product would hold one Argyle "account" per platform per worker (Uber, Lyft, DoorDash, Instacart = up to 4 billable accounts per user).
- Data is near-real-time at best: hours, not minutes. Argyle cannot support live in-shift features such as reacting to an offer as it arrives. It suits after-the-fact analytics such as earnings per hour or mile, tips and ratings trends.

### Gaps
- The actual `refresh_frequency` for Uber, Lyft, DoorDash and Instacart is not public. It needs an Items API call.
- Maximum historical depth per platform is not documented (e.g. whether Uber returns all trips since signup or only the last N months).
- Whether `ratings.updated` fires on each refresh when a rating changes is implied by the webhook's existence but not confirmed for these platforms.

## Argyle: pricing model, acceptable use, FCRA

### Takeaway
Argyle does not publish prices. Secondary sources describe per-successful-connection fees plus a monthly per-account monitoring (refresh) fee, and the docs confirm that re-enabling refresh bills a "new account connection". The October 2026 customer terms allow use for an "Agreed Purpose": providing the products or services the consumer is seeking. Nothing found limits use to lending or verification, so a worker-facing analytics product appears permissible in principle. The terms set out detailed FCRA rules: Argyle is not a consumer reporting agency, and customers must not use Argyle to build consumer reports for third parties without a Service Order.

### Cited Findings
- G2: Argyle "has not provided pricing information." — [G2](https://www.g2.com/products/argyle/pricing)
- A vendor-FAQ aggregator says customers pay "per successful account connection, direct deposit switch, and for continuous monitoring", with a small per-month, per-account fee for ongoing monitoring. This is secondary and undated. — [FeaturedCustomers Argyle FAQ](https://www.featuredcustomers.com/vendor/argyle/faq); a similar description appears at [SpotSaaS](https://www.spotsaas.com/product/argyle/pricing)
- APIs.io says pricing is negotiated and "metered on completed verifications and generated reports". This is secondary. — [APIs.io Argyle plans](https://apis.io/plans/argyle-financial/argyle-financial-plans-pricing/)
- Docs confirm per-account connection billing: re-enabling ongoing refresh means "The account will be billed as a new account connection." — [Argyle accounts.yaml](https://docs.argyle.com/openAPI/accounts.yaml)
- Open Payroll Customer Terms are "Last updated: October 1, 2026". Consumer Data may be processed for "providing, or facilitating another Person's provision of, the products, services, or benefits the applicable Consumer is seeking, in accordance with Law and Customer's agreements with and disclosures to that Consumer, and for no other purpose (the 'Agreed Purpose')." — [Argyle Open Payroll Customer Terms](https://argyle.com/legal/open-payroll/customer-terms)
- FCRA clauses in the same terms — [Argyle Open Payroll Customer Terms](https://argyle.com/legal/open-payroll/customer-terms):
  - The service "is not designed or intended to cause Argyle to act as a consumer reporting agency."
  - "Customer must not instruct or request that Argyle assemble or evaluate Consumer Data for the purpose of furnishing consumer reports to third parties."
  - The customer may be a CRA "only to the extent disclosed in a Service Order."
  - The customer must not furnish Consumer Data to any CRA except as set out in a Service Order.
  - If data is used for an action adverse to a consumer, the customer must give FCRA-equivalent adverse-action rights.
  - Argyle may amend the agreement if a change would bring use under the FCRA.
- The terms bar re-delivering previously delivered data for a new purpose "without both that Consumer's consent and a refreshed retrieval and delivery... (subject in all cases to the applicable fees)." — [Argyle Open Payroll Customer Terms](https://argyle.com/legal/open-payroll/customer-terms)
- Other Argyle legal documents relevant to a build: Data Protection Addendum, Messaging Policy, Service Levels, Support Policy and Subprocessors (all under argyle.com/legal/open-payroll/). — [Argyle Legal](https://argyle.com/legal)
- Argyle markets gig data to lenders, e.g. its "accurate underwriting for gig worker loans" blog post. — [Argyle blog](https://argyle.com/blog/accurate-underwriting-for-gig-worker-loans)

### Inferences
- A worker-facing dashboard, where the worker is the consumer seeking the service, fits the "Agreed Purpose" wording. FCRA exposure arises mainly if the app shares worker data with third parties for eligibility decisions (credit, insurance, housing, employment). If the product ever offers "share your verified earnings with a lender or landlord", expect a Service Order and FCRA review.
- Cost scales per platform connection, and four connections per worker multiplies the unit cost. Budget should assume a connection fee plus a monthly refresh fee for each platform account.

### Gaps
- No published or reported dollar figures for Argyle per-connection or monthly refresh pricing were found. Minimums or platform fees need a sales call.
- I did not read the full Data Protection Addendum (e.g. retention limits, de-identified or aggregate use of data). Whether the app may use pooled data across workers for benchmarks such as "your acceptance rate versus the city average" should be checked in the DPA and with Argyle.

## Reliability, MFA, and platform action against aggregators

### Takeaway
Connections depend on the worker's platform login credentials and break on credential changes, MFA problems, SSO logins and concurrent sessions. Argyle documents specific failure modes. I found **no** reported lawsuit or public blocking action by Uber, Lyft, DoorDash or Instacart against Argyle or similar consumer-permissioned aggregators. Absence of evidence is not proof, and platforms' terms of service generally restrict automated access.

### Cited Findings
- Argyle connection error types include:
  - invalid credentials or "failed or misconfigured multi-factor authentication (MFA)"
  - `mfa_exhausted`, when the user exits the MFA screen
  - disconnected accounts that require re-authentication
  - unsupported physical MFA methods and unsupported SSO (Google, Facebook) logins
  - rideshare accounts with more than one driver, which fail because "Argyle only supports single-driver accounts"
  - no new connection if the user is logged in on another device, so that other sessions are not disconnected

  — [Argyle account connection errors](https://docs.argyle.com/api-reference/account-connection-errors); [legacy version](https://docs.argyle.com/legacy/guides/troubleshooting/account-connection-errors)
- Items carry a `status` of `healthy`, `issues` or `unavailable` with `status_details` (example: "The Item is down due to scheduled maintenance but should be back shortly."). Platform outages are therefore an expected, modelled condition. — [Argyle items.yaml](https://docs.argyle.com/openAPI/items.yaml)
- I found no reporting of an Uber, Lyft, DoorDash or Instacart lawsuit, injunction or block against Argyle, Gridwise or similar data aggregators. — search results, December 2026; no primary source found
- Platforms have publicly disputed aggregator-derived findings. Uber called Gridwise-based earnings figures "misleading", and DoorDash noted that the UC Berkeley study omitted 654 DoorDash drivers. — [Yahoo News, about 2024](https://www.yahoo.com/news/many-drivers-uber-lyft-doordash-094502073.html)
- Consumer apps (Gridwise, Solo) operate at scale using the same consumer-permissioned login model:
  - Gridwise lists Uber, Lyft, Uber Eats, DoorDash, Instacart and many others.
  - Solo says it connects 28 platforms, including DoorDash, Uber, Uber Eats, Lyft and Instacart.

  — [Gridwise App Store listing](https://apps.apple.com/us/app/gridwise-gig-driver-assistant/id1215991382); [Solo](https://worksolo.com/)
- Historical precedent: in 2019, Uber gave API developers seven days' notice that access to its APIs would end unless they had an "existing partnership". — [Hacker News, June 2019](https://news.ycombinator.com/item?id=20118266)

### Inferences
- Expect periodic reconnect prompts, especially when workers change passwords or when platforms change login flows. Building UX around `accounts.updated` and `connection.error_code` is necessary.
- Workers who log into Uber with Google or Apple SSO may be unable to connect. The size of that population is unknown.

### Gaps
- No public uptime or success-rate data for Argyle connections to these four platforms was found. No Reddit or HN developer threads with first-hand reliability reports were found in this pass.
- I could not verify whether Uber, DoorDash, Lyft or Instacart terms of service explicitly prohibit credential-sharing with third-party aggregators, or whether any have sent cease-and-desist letters privately.

## Other providers: Pinwheel, Truv, Atomic, Plaid Income, others

### Takeaway
All of these are oriented to income or employment verification and direct-deposit switching. None documents a ratings or acceptance-rate object. Truv and Pinwheel have a generic **Shifts** object: time entries plus aggregated earnings, typed `delivery` or `rideshare` in Truv. That is much coarser than Argyle's trip-level Gigs. Atomic's gig focus is direct-deposit and payout-card switching for DoorDash and Uber. Plaid Payroll Income claims gig-worker support but returns paystub-style data. Argyle is the only provider found with documented ratings, acceptance rate and trip geolocation.

### Cited Findings
**Truv**
- Help centre: "Truv integrates with platforms like Uber, Lyft, DoorDash, and other similar services to securely access your income data." Users pick the "Gig" option in Truv Bridge "to share gig economy earnings with lenders". Instacart is not named. — [Truv Help](https://help.truv.com/does-truv-support-gig-economy-platforms-and-self-employment-income)
- Truv Shifts object fields:
  - `start_date`, `end_date`
  - `time_entries[]` (`start`, `end`, `entry_date`)
  - `earnings[]` (`name`, `amount`, `category` ∈ regular/overtime/bonus/commission/other_pay, `rate`, `units`)
  - `type` ∈ `other`, `delivery`, `rideshare`, `shift`

  There are no location, distance, tips-specific, rating or acceptance fields. — [Truv Shifts object](https://docs.truv.com/api-reference/shifts/object.md)
- Truv has shift webhook events and a government "self-employed income" product covering gig work. — [Truv docs index](https://docs.truv.com/llms.txt)

**Pinwheel**
- Pinwheel has a List Shifts endpoint (`/v1/accounts/{account_id}/shifts`): "ongoing and completed work performed by an end user. It includes details about shift dates, timestamps, the type of work, and associated earnings", in reverse chronological order. — [Pinwheel List Shifts](https://docs.pinwheelapi.com/reference/list_shifts_v1_accounts__account_id__shifts___get)
- Funding coverage says Pinwheel tracks non-traditional income, "including payments from gig platforms like Uber". This is a secondary, undated news item. — [AOL/Pinwheel Series B](https://www.aol.com/finance/pinwheel-raises-50m-series-b-120033753.html)
- A third-party directory describes Pinwheel's shift data as part of "Pinwheel Verify". This is unconfirmed from Pinwheel's own pages. — [APIs.io Pinwheel](https://apis.io/providers/pinwheel-api/)

**Atomic**
- UserLink covers "Deposit" (direct-deposit switch) and "Verify" (income and employment). The Verify data model includes Timesheets (`paid`/`unpaid`/`scheduled` entries) but no gig-trip, rating or acceptance fields. — [Atomic docs index](https://docs.atomicfi.com/llms.txt); [Atomic Employment Data](https://docs.atomicfi.com/reference/employment-data.md)
- "Gig Payouts" puts the customer's debit card on file as the platform's fast-payout card in the same session as a deposit switch. Status:
  - DoorDash (Fast Pay): Available
  - Uber (Instant Pay / Cash Out): Available
  - Lyft (Express Pay): "Coming soon"
  - Instacart: not listed

  — [Atomic Gig Payouts](https://docs.atomicfi.com/guides/debit-card-payouts.md)

**Plaid Income**
- "Payroll Income (US only) allows you to instantly verify employment details and gross income information, including the information available on a pay stub, from a user-connected payroll account. Payroll Income supports approximately 80% of the US workforce, including gig income workers." There is no gig-trip or rating object in the Income docs. — [Plaid Payroll Income](https://plaid.com/docs/income/payroll-income/index.html.md); [Plaid Income intro](https://plaid.com/docs/income/index.html.md)
- A secondary site says Plaid's Bank Income can label deposit streams from Uber, Lyft, DoorDash and Instacart as gig income. This is unverified against Plaid docs. — [CompareLoanApps, 2026](https://compareloanapps.com/blog/best-loan-apps-for-gig-workers-and-self-employed/)

**Other connectors (consumer apps, not B2B APIs)**
- Gridwise and Solo sync earnings and trips from Uber, Lyft, DoorDash, Instacart and more for their own end users. Neither offers a public developer API in the sources found. — [Gridwise App Store](https://apps.apple.com/us/app/gridwise-gig-driver-assistant/id1215991382); [Solo](https://worksolo.com/)

### Inferences
- For ratings, acceptance rate or trip-level location, distance and tips, Argyle is the only documented option. Truv and Pinwheel Shifts could serve a fallback "earnings per shift and hours" view.
- Bank-transaction-based income (Plaid Bank Income, Finicity) gives only payout deposits per platform, with no trip, rating or hours data.

### Gaps
- None of Pinwheel, Truv, Atomic or Plaid publishes which fields are populated for Uber, Lyft, DoorDash or Instacart. Pinwheel's shift response schema could not be retrieved (the docs page did not render for the fetch tool).
- Whether Truv or Pinwheel cover Instacart shoppers and Uber Eats couriers specifically is unconfirmed.
- I found no other B2B provider (e.g. Steady, Finicity) with documented ratings or acceptance data for these platforms in this pass.

## Official, worker-permissioned platform APIs

### Takeaway
Uber's Driver API still exists in its documentation: `/partners/me` (profile, ratings, trip count, account status), `/partners/payments` and `/partners/trips`. Uber states that "Access to the Driver API is currently limited", and new developers must apply with no stated criteria. No official worker-data API was found for Lyft, DoorDash or Instacart in this pass.

### Cited Findings
- Uber Driver API endpoints:
  - Profile `GET /partners/me`: profile details, "ratings, trip count, and account status"
  - Payments `GET /partners/payments`: earnings, tolls, sales tax
  - Trips `GET /partners/trips`: "city, fare, distance, and duration of each trip"

  Access: "Access to the Driver API is currently limited." "If you are interested in using this API, apply for access on the Drivers Product Page." — [Uber Developers: Driver API intro](https://developer.uber.com/docs/drivers/introduction)
- Privileged scopes require Uber team approval before wider distribution. — [Uber Driver API tutorial](https://developer.uber.com/docs/drivers/tutorials/api/introduction)
- Uber launched the Driver API in October 2016. — [TechCrunch, 2016-10-26](https://techcrunch.com/2016/10/26/ubers-new-driver-api-gives-developers-access-to-ubers-other-user-pool); [Uber Engineering](https://eng.uber.com/driver-api/)
- In June 2019 Uber told API developers that access would be cut in seven days without an "existing partnership". — [Hacker News, 2019](https://news.ycombinator.com/item?id=20118266)

### Inferences
- The Uber Driver API is the only official route found, and it is gated behind a partnership. It would cover Uber only and still needs approval. Realistically, a multi-app product depends on credential-based aggregators.
- Uber's own API exposes "account status". If it were obtainable, that would fill the deactivation-status gap left by Argyle.

### Gaps
- Whether Uber currently approves new Driver API applicants (late 2026) is unknown. The docs say only "limited", and it would take an application to find out.
- I did not find documentation of official worker-data APIs from Lyft, DoorDash or Instacart. This was not exhaustively searched, but no evidence of any exists in the results.
