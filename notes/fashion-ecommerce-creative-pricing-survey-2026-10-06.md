# Fashion and Ecommerce Creative Pricing Survey Draft

Prepared October 6, 2026. Internal questionnaire and implementation specification. No responses have been collected.

## Recommended design

Use Tally with a connected Google Sheet, subject to the pilot. Ask each respondent about their most recent completed paid engagement in the past six months. Route them into one of six service modules. This yields a matched record of scope, quote, actual effort and commercial outcome without asking anyone to reconstruct their entire business.

Invite freelancers, independent creative directors, photographers, AI creatives, studio owners and agency producers who personally prepare or approve quotes. Include traditional, AI and hybrid workflows. This is a supplier survey; a buyer study would need a separate questionnaire.

The main path is provisionally 15–20 minutes, depending on the service and access to records. Measure completion time in the pilot before advertising a duration. All money questions, exact time figures, age and narrative answers are optional. Require only consent, eligibility and routing. Do not force guesses.

## Form introduction

**Title:** How Fashion and Ecommerce Creatives Scope and Price Their Work

**Description:** Astria is researching how creatives and studios scope projects, prepare quotes and handle work that changes after approval. We welcome photography, video, AI and hybrid practices. Please answer about your own experience, rather than what you think someone should charge.

You will be asked about one recent completed paid engagement. Having your quote, invoice or time notes nearby may help, but estimates are welcome. Financial questions are optional. Do not share client names, confidential documents or identifying project details.

We plan to report grouped findings about quoting, effort and project scope. Individual answers will not be published. Any interview or attributed quotation requires separate permission. This is research, not a sales enquiry.

**Before launch:** Add the actual research contact, privacy notice, data retention period and responsible organization details. Keep the form closed until these are confirmed. Do not call the survey anonymous if platform metadata or linked follow-up details can identify a respondent.

## Build conventions

R = required routing or consent. O = optional. All fields are O unless marked R. SC = single choice; MC = multiple choice; N = numeric; T = short text; L = paragraph. Each subfield below is a separate control and export column, even when grouped on one page. Avoid wide matrix questions on mobile.

Numeric fields accept nonnegative values, with decimals for hours and money; counts are whole numbers. Every numeric field has a companion response-status control: Exact from records / Approximate estimate / Not known / Prefer not to answer / Not applicable. Show the numeric box only for Exact or Approximate. Zero is a real answer; a blank is missing. Prefix export fields with the question or module ID.

Keep ordered scales in order. Randomize unordered lists where the platform supports it; leave Other, None and Not applicable at the end. For MC questions that ask for up to three, enforce the maximum where possible and make None exclusive. Include a text box when Other is selected.

## Consent and eligibility

**Q01 — May we use your answers in grouped research findings?** SC, R.
- Yes, I am 18 or older and agree.
- No.
No → end without entering the research questionnaire. Clear research data for nonconsenting entries.

**Q02 — Which best describes your involvement in this work?** SC, R.
- I personally prepare or approve client quotes as a freelancer or independent creative.
- I personally prepare or approve client quotes for a studio or agency.
- I deliver the work but do not prepare or approve quotes.
- I buy or commission this work.
- I am exploring this work and have not yet sold it.
- Other.

First two → supplier path. Others → short thank-you screen explaining this study is for suppliers involved in quoting; optional separate interest form. Do not mix these respondents into supplier results.

**Q03 — Which of these services have you sold in the past 12 months?** MC, R.
- Lookbook template creation: developing a reusable visual setup or workflow for future collections.
- Running lookbooks: producing a collection using an existing approved template or style.
- Campaign images: concept-led still imagery for launches or brand marketing.
- Campaign video: concept-led motion assets for launches, ads or brand marketing.
- Lookbook videos: repeatable motion assets showing garments, products or collection looks.
- Guidance, tutorials or workshops for brands or studios.
- None of these.

None → end. Use these definitions consistently in invitations and the article methodology.

## About your practice

**Q04 — How is your business organized?** SC.
Solo practice / Solo lead with regular contractors / Studio or agency with 2–5 people / 6–20 / 21 or more / Other.
Count the regular delivery team, including regular contractors; do not count the client's staff.

**Q05 — In which country is your business based?** Country dropdown with Other and Prefer not to answer.

**Q06 — How many years have you worked professionally in creative services?** N.

**Q07 — How many years have you worked on fashion or ecommerce projects?** N.
This may be less than Q06. Flag inconsistencies for review rather than silently changing them.

**Q08 — What was your main professional background before your current practice?** SC.
Photography / Film or video production / Graphic design or art direction / Advertising or marketing / Fashion design or styling / Ecommerce operations / Technology or software / Entered directly through AI creative work / Other.

**Q09 — Which methods have you used in paid client work in the past 12 months?** MC.
Photography / Filmed video / CGI or 3D / Generative AI imagery / Generative AI video / Conventional retouching or compositing / Other.

## Choose one recent project

**Q10 — Have you completed a paid engagement in one of these services in the past six months?** SC, R.
Yes / No.
No → skip Q11–Q30 and the service module; answer Q31 onward about general practice. Keep this cohort separate from completed-project analysis.

**Q11 — What was the primary service in your most recent completed engagement?** SC, R.
The six Q03 service categories.
For a package with several services, choose the category with the largest share of your work and report the whole package. Do not choose your best, worst or highest-paying example. For an ongoing retainer, use the most recent completed billing period, not the lifetime contract.

**Q12 — What period are you reporting?** Grouped fields.
- Q12a: Completion month and year. Month/year selector.
- Q12b: Reporting unit. SC: One project or package / One month of a retainer / Another completed billing period.
- Q12c: If another billing period, number of calendar days covered. N.
- Q12d: Were other services bundled with the primary service? MC: remaining service categories / None.
- Q12e: Can you separate the primary service's fee and effort from the package? SC: Yes from records / Approximately / No / Not applicable.
Use whole-package values throughout the common questions. Do not attribute a bundled total to its primary service alone.

**Q13 — Who directly contracted and paid you?** SC.
Fashion brand / Other ecommerce brand / Retailer or marketplace / Creative or marketing agency / Production studio / Other.

**Q14 — What best describes the end brand's market position?** SC.
Value or mass market / Mid-market / Premium / Luxury / Mixed / Not known.

**Q15 — How many employees did the end brand have, approximately?** SC.
1–9 / 10–49 / 50–249 / 250 or more / Not known.

**Q16 — Was this a new or returning client?** SC.
First engagement / Returning client / Existing retainer / Other.

**Q17 — Where was the end brand based?** Country dropdown, with Multiple countries and Not known.

**Q18 — What was the main production method for this engagement?** SC.
Mainly photographed or filmed / Mainly generative AI / Mainly CGI or 3D / Mixed methods, with no single method dominant / Training or advice without asset production / Other.

## Relevant service module

Show only the module selected in Q11. These questions refer to the same engagement or billing period. Then return every route to Q19.

### T1 Lookbook template creation

**T1a — How many distinct reusable visual setups were initially agreed?** N.
A setup is a distinct combination of visual direction, model or casting approach, scene, lighting and views; not every generated candidate.

**T1b — How many product style and color combinations were used to test the template before acceptance?** N.
Count each colorway separately; ignore size-only variants.

**T1c — What did you deliver?** MC.
Reusable prompts or workflow / Style guide / Reference set / Sample images / Product-fidelity acceptance checklist / Client training or handover / Editable source files / Other.

**T1d — How was reuse agreed?** SC.
Client-exclusive / Nonexclusive, creator may reuse / Client-specific output with creator retaining the underlying workflow / Not specified / Other.

**T1e — How was template development charged?** SC.
Separate setup fee / Included in first collection run / Spread across future runs or retainer / Licensing or royalty arrangement / Other.
If licensing or royalty: optional L, describe the basis without naming the client.

### T2 Running lookbooks

**T2a — How many product style and color combinations were agreed at approval?** N.
Count each colorway separately; ignore size-only variants.

**T2b — How many were actually delivered?** N, same definition.

**T2c — How many distinct final images were agreed at approval?** N.
Do not count simple crops or file-format exports as new images.

**T2d — How many distinct final images were actually delivered?** N.

**T2e — What was the starting template situation?** SC.
Approved template supplied by client / Existing template I had created / Existing template needing adaptation / New template developed within the package / No reusable template.

**T2f — Approximately what share of product style and color combinations required manual correction or another production attempt after the first review?** SC.
None / 1–25% / 26–50% / 51–75% / 76–100% / Not tracked.

### T3 Campaign images

**T3a — How many creative concepts were included at approval?** N.
Concept means a distinct creative direction, not a variation of one image.

**T3b — How many distinct final images were agreed at approval?** N.

**T3c — How many distinct final images were actually delivered?** N.

**T3d — How many additional crops, sizes or channel adaptations were delivered?** N.
Count exported adaptations separately from distinct images.

**T3e — How many product style and color combinations appeared in the final work?** N.
Count colorways separately; ignore size-only variants.

### T4 Campaign video

**T4a — How many distinct master edits were agreed at approval?** N.
A master edit has a materially different story or sequence. Simple crops, subtitle versions and exports are adaptations.

**T4b — How many master edits were actually delivered?** N.

**T4c — What was the combined duration of delivered master edits in seconds?** N.
Do not add the duration of duplicate exports or adaptations.

**T4d — How many cutdowns, aspect-ratio versions or language versions were actually delivered?** N.

**T4e — Which production responsibilities were included?** MC.
Concept or script / Storyboard / Asset or reference preparation / Filming or generation / Product or identity correction / Editing and compositing / Music and sound / Voiceover / Captions / Other.

### T5 Lookbook videos

**T5a — How many product style and color combinations were agreed at approval?** N.

**T5b — How many were actually delivered?** N.

**T5c — How many distinct final clips were agreed at approval?** N.

**T5d — How many distinct final clips were actually delivered?** N.

**T5e — What was the combined duration of delivered distinct clips in seconds?** N.
Exclude duplicate exports.

**T5f — What source material did you start with?** MC.
Client photographs / Client footage / Images I had produced / New filmed footage / CGI or 3D assets / Other.

### T6 Guidance and workshops

**T6a — What format did you deliver?** SC.
Live remote workshop / In-person workshop / Recorded tutorial package / One-to-one guidance / Multi-session team program / Mixed / Other.

**T6b — How many live teaching or guidance hours were delivered?** N.
Exclude preparation, travel and follow-up. Recorded-only → Not applicable.

**T6c — How many participants attended?** N.
Recorded-only → Not applicable.

**T6d — How many hours did you spend preparing or customizing the material?** N.
For reused materials, report preparation for this client, not historic development.

**T6e — What did the fee include beyond the session itself?** MC.
Brand-specific examples / Hands-on exercises / Recordings / Reusable learning materials / Workflow setup / Follow-up support / None / Other.

**T6f — If follow-up was included, how many support hours were agreed?** N.
Show if T6e includes Follow-up support.

**T6g — What was the charging unit?** SC.
Per session or day / Per participant / Per program / Ongoing advisory retainer / Recorded-content licence / Other.

## From pitch to approval

**Q19 — How did this engagement reach you?** SC.
Existing client / Referral / Direct outbound contact / Social content or portfolio / Marketplace or platform / Agency or studio partner / Competitive tender / Other.

**Q20 — What did you do before the work was approved?** MC.
Discovery call / Brand and audience research / Moodboard or treatment / Test image or video / Technical feasibility test / Product/reference audit / Shot list or deliverable plan / Supplier estimates / Written proposal / Other / None.

**Q21 — How much active time did you personally spend before approval?** Two separate N fields.
- Q21a: Discovery, research, treatment, tests and proposal preparation, hours.
- Q21b: Negotiation, meetings and quote revisions, hours.
Do not include waiting for replies. Do not include these hours again in Q25.

**Q22 — How was this work before approval compensated?** SC.
Fully paid / Partly paid / Unpaid / Paid only if the project went ahead / Included in an existing retainer / Other.

**Q23 — How many calendar days elapsed from the first substantive enquiry to written approval?** N.
For an established retainer, report approval of this period's brief if there was one; otherwise Not applicable.

**Q24 — How many revised quote versions did you send after your first quote?** N.
Zero means the first version was accepted. This counts revised commercial proposals, not creative revisions.
Optional SC follow-up Q24a: Between the first quote and approval, did the deliverables or responsibilities change? Unchanged / Reduced / Expanded / Both removed and added / Not sure.

## Delivery effort and estimation

**Q25 — How many active hours did you personally expect delivery to take, and how many did it actually take?** Two separate N fields.
- Q25a: Expected hours at approval.
- Q25b: Actual hours after approval.
Include preparation, production, selection, editing, product checks, meetings, revisions, delivery, handover and project administration. Exclude Q21 and passive waiting. For workshops, include preparation, teaching and support. Do not convert calendar days to hours.
Optional Q25c, N: How many calendar days elapsed from approval to final delivery or handover? Include client waiting time. For a retainer, use the reported period; do not include earlier periods.
Optional Q25d, N: If a team delivered this work, what were the total active delivery hours across all contributors, including you? Count person-hours, not days; use Not tracked if unavailable.

**Q26 — Approximately how many of your actual delivery hours were spent on revisions or rework?** N.
These hours are part of Q25b, not additional to it.

**Q27 — What changed the required effort compared with your estimate?** L.
Optional, 1–3 sentences. Ask before showing Q28's list. If effort matched the estimate, say so. Do not name the client.

**Q28 — Which factors increased required effort on this engagement?** MC, choose up to three.
Unclear initial brief / Poor or missing references or product inputs / More products or assets added / Product color, print, shape or fit corrections / Maintaining identity or style consistency / Technical failures or repeated generation / More complex editing or sound / Additional approval stakeholders / Slow or conflicting feedback requiring rework / Creative direction changed after approval / More adaptations or languages / Rights or clearance changes / Workshop customization or learner setup / Contractor coordination / My own estimate or skill gap / Other / None.
Do not use this capped selection as a measure of every issue's prevalence.

**Q29 — How many client revision rounds were included at approval, and how many occurred?** Two N fields.
- Q29a: Included rounds; separate SC status also allows Unlimited and Not specified.
- Q29b: Actual rounds.
A round is one consolidated client feedback cycle. Internal failed attempts are not client revision rounds.

**Q30 — Did the agreed scope change after approval?** SC.
Yes / No / Not sure.
If Yes:
- Q30a: How was extra work handled? MC: Additional fee approved / Existing deliverables reduced / Deadline extended / I absorbed the extra work / Request declined / Other.
- Q30b: What share of the extra active work was covered by an additional approved fee? SC: None / Less than half / About half / More than half but not all / All / Not known.

## How you quote

All eligible respondents answer Q31–Q33. Q34–Q38 apply only to respondents with a Q11 project.

**Q31 — Which commercial arrangements have you actually used in the past 12 months?** MC.
Fixed project or package fee / Hourly or daily billing / Per product, image, clip or other unit / Recurring retainer / Setup fee plus production fee / Base fee plus performance payment / Commission or revenue share without a base fee / Licensing or royalty / Other.

**Q32 — When preparing a quote, which inputs have the greatest influence on your price?** MC, choose up to three.
Estimated labor / Deliverable volume / Creative or technical complexity / Direct expenses / Usage rights or exclusivity / Client budget / Expected business value / Previous comparable projects / Market or competitor information / Risk buffer / Relationship or strategic opportunity / Other.

**Q33 — Before quoting, which checks do you usually make?** MC, choose up to three.
Budget confirmed / Decision-maker identified / Brief and acceptance criteria agreed / Product inputs or references checked / Timeline and feedback availability checked / Intended usage clarified / Client payment history or references checked / Technical feasibility tested / None / Other.

**Q34 — Which best describes the arrangement for the selected engagement?** SC.
Fixed project or package fee / Hourly or daily billing / Per-unit billing / Retainer / Setup plus production fee / Base fee plus performance payment / Commission or revenue share without base / Licensing or royalty / Other.
Keep the general-practice question separate from this project's arrangement.

If Retainer:
- Q34r1: What was included? SC: Defined deliverable volume / Reserved hours or days / Access or availability / Combination / Other.
- Q34r2: How were overages handled? SC: Separate bill / Swapped or deferred work / Absorbed / Renegotiated next period / No overages / Not specified.
If performance payment or commission:
- Q34p1: What triggered the variable fee? SC: Attributed sales / Leads / Ad spend / Profit / Agreed performance target / Other.
- Q34p2: What measurement was agreed? L. Prompt for attribution window, baseline, data access and exclusions; do not request brand data.
- Q34p3: Was any variable payment received for the reported period? SC: Yes / Not yet due / Due but not received / No payment earned / Not known.

**Q35 — Which items were explicitly addressed in the agreed quote or contract?** MC.
Deliverable quantities / Product and input requirements / Acceptance criteria / Revision limits / Change requests / Usage channels, duration and territory / Exclusivity or reuse / Payment schedule / Cancellation / Ownership and editable source files / Tool or asset licences / Handover or support / None / Other.
This is an inventory of reported contract terms, not a legal assessment.

## Project budget and commercial outcome

Introduction: These questions are optional and used for internal analysis. Use the same currency, scope and billing period throughout. Exclude sales tax or VAT and client-paid media spend. Amounts should cover your business's engagement, not the brand's entire marketing campaign.

**Q36 — What currency was used?** Currency dropdown, with Other plus three-letter code.
If respondent declines all financial answers, skip Q37.

**Q37 — Please enter the amounts you know for the selected engagement.** Separate optional N fields, each with the numeric status control.
- Q37a: Client's stated budget for your engagement before your first quote; leave unknown if not disclosed.
- Q37b: Your first total quote for this scope.
- Q37c: Total amount agreed at approval.
- Q37d: Final total invoiced for the same engagement or billing period, including approved additions and earned variable fees.
- Q37e: Amount actually collected so far.
- Q37f: Direct cash expenses originally estimated at approval.
- Q37g: Direct cash expenses actually incurred.

For f and g, include contractors, production purchases/rentals, project-specific tools/assets, generation charges and travel paid by your business. Exclude owner labor, fixed payroll and general overhead. Do not equate invoice minus these expenses with profit. If a pass-through expense is in the invoice, include its corresponding expense. If billed directly to the client by another supplier, exclude both.

For commission arrangements, do not count projected performance payments as agreed or invoiced revenue. Include only an agreed guaranteed amount in c; use zero if no guarantee. Mark expected variable income separately in an optional note. A fixed-price comparison cannot be calculated from a zero guarantee.

**Q38 — What is the payment status?** SC.
Fully paid / Part paid, balance not yet due / Part paid, balance overdue / Unpaid, not yet due / Unpaid, overdue / Disputed / Other.
Optional N follow-up for overdue balances: Days overdue.
Optional SC: Did the project meet your own financial expectations? Exceeded / Met / Fell short / I did not set a target / Not known.

## Clients and creative collaborators

**Q39 — What most often makes you decline or rescope a potential client?** MC, up to three.
Budget and scope mismatch / Unclear decision ownership / Unrealistic deadline / Weak product inputs / Unclear usage or rights / Unwillingness to agree payment terms / Unpaid speculative work requested / Fit with my creative skills or style / Communication or feedback problems / Previous payment concerns / None / Other.

**Q40 — When choosing a creative collaborator or subcontractor, what matters most?** MC, up to three.
Relevant portfolio and taste / Product fidelity and consistency / Technical workflow skill / Reliable delivery / Clear communication / Cost and estimate accuracy / Ability to handle revisions / Rights and asset management / Fashion or ecommerce knowledge / I do not hire collaborators / Other.
If I do not hire collaborators, make it exclusive.

**Q41 — What one question or check would you recommend before accepting a brand project?** L.

**Q42 — What would you change in your next quote based on experience?** L.
Invite one concrete change rather than a general pricing philosophy.

## Optional background and follow-up

**Q43 — What is your age group?** SC.
18–24 / 25–34 / 35–44 / 45–54 / 55–64 / 65 or older / Prefer not to answer.
Ask at the end. Use experience as the main analytical comparison; avoid publishing tiny age groups.

**Q44 — Would you consider a short research interview?** SC.
Yes / No.
Yes → link to a separate contact form asking name and email. Keep contact information outside the survey dataset. Collect any record-linking permission explicitly; the default contact form should not carry the response ID.

**Q45 — How may we use the written answers you provided?** SC.
Grouped themes only / You may contact me to discuss an anonymous quotation / You may contact me to discuss an attributed quotation / Do not use my written answers.
Contact permission does not itself authorize publication of a quotation. Obtain approval of exact wording and attribution later. If either contact option is selected, show the separate contact-form link even if Q44 was No.

**Thank-you screen:** Thank you for sharing how you work. Your experience will help us explain what goes into fashion and ecommerce creative projects. A separate optional link lets you request the published findings or volunteer for an interview.

## Interview guide

Use interviews for detail that would make the main form too long. Recruit different service types, workflows and business sizes, including people whose project stayed on plan.

1. Walk through the enquiry, pitch, first quote, negotiation, approval, production and collection of payment.
2. Which information was missing when you priced it? What would have changed your estimate?
3. How did the first quote differ from the approved scope? What was removed or added?
4. What looked like a quick task but proved difficult? What was the acceptance standard?
5. What did you absorb, charge for, decline or exchange for a smaller deliverable set?
6. How do you qualify a brand and assess a collaborator before committing?
7. For templates: what makes a setup reusable, who can reuse it, and what is a new paid template?
8. For lookbook runs: what varies by product, colorway, view and correction workload?
9. For video: what drives work beyond runtime—shots, continuity, product accuracy, edit versions, sound or approvals?
10. For workshops: how much reusable material versus client-specific preparation, and what follow-up is expected?
11. For retainers or commissions: how are capacity, overages, attribution and access to results handled?
12. What should another creative put in a quote to prevent the same problem?

If they offer documents, ask for a redacted version and separate permission to store it. Do not request client names or unredacted confidential quotes.
