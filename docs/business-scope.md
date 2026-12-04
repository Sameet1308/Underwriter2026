# Business scope

What we cover, what we don't, and why it matters to an insurer. This is a shared working file: add your points in the **Team notes** table at the end. The blueprint (`docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx`) remains the submitted version.

## 1. In one line
Claude agents prepare personal auto adverse decisions across the policy lifecycle, with cited reasons and a less adverse option where one exists. The same engine triages small commercial auto submissions. The underwriter approves every decision.

## 2. Line of business and focus
| | Primary flow | Secondary flow |
|---|---|---|
| **Line** | Personal auto (individuals and households) | Small commercial auto (small business fleets) |
| **Unit of work** | The **adverse decision letter (ADL)**: any decision against the customer, and the notice that explains it | A broker submission |
| **Stages** | New business, mid-term review and renewal | New business only |
| **Role in the story** | The business case: ROI, shadow mode, compliance | Proof of reuse: same engine, new guideline pack. Shows Claude reading messy documents and the Microsoft 365 connector |
| **Demo depth** | Renewal in full; new business and mid-term short | 1–2 clean submissions, about 2 minutes |
| **Build priority** | First. Must be flawless | Second. Dropped from the live demo (and described instead) if not solid by 18 Jan 2027 |

"Property and casualty" (P&C) is the industry sector. Auto is part of P&C. We do **not** cover property, home, life or health insurance.

## 3. Business problems
| # | Problem | Who feels it |
|---|---|---|
| 1 | Underwriters collect data from several systems (policy, MVR, claims history, prior insurance, inspections) before they can decide | Underwriters |
| 2 | ADL work is manual and high-volume (thousands a month at a large carrier, several FTEs of work) | Underwriters, leadership |
| 3 | Reasons in notices are weak or inconsistent, and state rules (permitted reasons, notice periods, required content) are easy to miss | Customers, compliance |
| 4 | Renewals are reviewed late or only above a threshold, so worsened risks renew | Leadership (loss ratio) |
| 5 | Customers are non-renewed when a less adverse option (excluding a driver, a surcharge) would have kept them | Customers, agents, leadership (retention) |
| 6 | Guidelines are applied unevenly across underwriters | Managers, compliance |
| 7 | Regulators expect AI-assisted decisions to be explained, tested and documented (NAIC AI Model Bulletin) | Compliance |
| 8 | Commercial auto: good broker submissions go unquoted because of capacity, not appetite (about 1 in 9, ISG) | Underwriters, brokers, leadership |

## 4. The enterprise flow (primary: personal auto)
How a real insurer runs it, and what our prototype covers.
**Covered** = built in the prototype. **Mock** = simulated with synthetic data. **Out** = not covered.

### Common steps (all three stages)
| Step | What happens at an insurer | Prototype |
|---|---|---|
| 1. Trigger | A new application, a mid-term event (new MVR, new claim, driver added), or a renewal entering its review window | Covered |
| 2. Routing | Workflow software sends the case to an agent, the business center or an underwriter | Covered (simple rules) |
| 3. Data gathering | Policy record, MVR, claims history (CLUE), prior insurance, vehicle and photo inspection | Covered (mock tools) |
| 4. Report ordering | The carrier pays per MVR or CLUE report, so it orders only what's needed | Covered (recommendation only) |
| 5. Guideline check | Apply each rule, with a citation | Covered |
| 6. Less adverse option | Can excluding a driver, a surcharge or a higher deductible keep the risk in guidelines? | Covered |
| 7. Recommendation | A decision with reasons and reason codes | Covered (recommended; the underwriter decides) |
| 8. Verification | An isolated check of every reason against the sources | Covered |
| 9. Authority and referral | Above-authority cases go to a manager | Covered |
| 10. ADL draft | A notice with state-required content, within the notice deadline | Covered (drafted only) |
| 11. Approval or override | The underwriter approves, edits or overrides, with a reason code | Covered |
| 12. Delivery | Mail (usually required), e-delivery with consent, agent copy | Out (no send) |
| 13. Dispute | The customer disputes and the case returns with its evidence | Out (roadmap) |
| 14. Audit record | Every step, approval and override is logged | Covered |

### What differs by stage
| Stage | Typical triggers | Possible outcomes | Demo depth |
|---|---|---|---|
| New business | Application from an agent or direct | Quote, quote with change, refer, decline | Short |
| Mid-term | New violation, new claim, driver added, misrepresentation found, licence revoked | No action, change at renewal, refer, cancellation for a permitted reason | Short |
| Renewal | Policy enters the review window (for example 90 days before expiry) | Renew, renew with change, refer, non-renew | **Full (main demo)** |

Inside the new-business window (60 days in CT, NY and TX), a policy can be cancelled for any lawful, specific reason. After it, mid-term cancellation is allowed only for the reasons the state lists, such as a revoked or suspended licence, fraud or material misrepresentation. Otherwise, mid-term reviews lead to a change or a flag at renewal.

If no permitted notice type and reason is clear, the case stops as **"Cannot determine ADL notice type"**, with the evidence, the flags and the data still needed.

### Secondary flow: small commercial auto new business
| Step | What happens at an insurer | Prototype |
|---|---|---|
| 1. Submission received | The broker emails the application, loss runs, and driver and vehicle schedules | Covered (Microsoft 365 connector or mock inbox) |
| 2. Intake | Extract the data into a risk profile and flag missing items | Covered |
| 3. Appetite and guideline check | Is this a business we write? Apply each rule, with a citation | Covered |
| 4. Prioritization | Rank the submission by appetite fit | Covered |
| 5. Recommendation | Quote, refer or decline | Covered (recommended; the underwriter decides) |
| 6. Broker email | Request for missing items | Covered (drafted only) |
| 7. Clearance, pricing, bind and issue | Duplicate checks, rating, policy issue | Out |

## 5. Underwriting rules in the guideline pack
| Category | Examples |
|---|---|
| Accidents | Only **chargeable** (at-fault, above a payout threshold) accidents count. Not-at-fault, glass and comprehensive claims are never used for adverse action. |
| Violations | Major (DUI, reckless driving) and minor (speeding), each with a lookback period |
| Licence | Suspended or revoked licence, SR-22 filing |
| Drivers | Undisclosed household driver, young driver, excluded driver |
| Misrepresentation | Facts on the MVR or in claims history that the application didn't disclose |
| Other | Lapse in prior insurance, garaging address mismatch, rideshare or business use |
| Not used | Credit (restricted in some states) and any protected attribute |

All values are synthetic and written by the team.

## 6. Adverse decisions and the notice
An adverse decision goes against the customer. Notice types: new business decline, cancellation in the new-business window, mid-term cancellation for a permitted reason, non-renewal, and conditional renewal with a surcharge.

Reason codes fall into five categories: driver record, application discrepancy, loss and violation, vehicle report, MVR.

A compliant ADL needs:
- Specific reasons, not just "underwriting reasons", each mapped to a reason code. The validator rejects generic reasons
- Only reasons the state permits
- The effective date and the state's notice period
- Where the state requires it, the customer's right to contact the state insurance department
- If an MVR or CLUE report was used (FCRA): the name of the reporting agency, the right to a free copy and the right to dispute
- A copy to the agent of record

**Deadline check:** latest approval date = expiry date − notice period − mailing days. Cases at risk of missing it go to the top of the queue.

## 7. States
- **2 to 3 U.S. states**, with **illustrative** rules (permitted reasons, notice periods, required content). They are not legal advice.
- Choose states whose rules differ, so the demo shows the notice changing by state without any code change.
- States: **Connecticut, New York and Texas** (agreed 3 Dec 2026)

## 8. Users
| User | Role in the flow |
|---|---|
| Underwriter | Reviews, edits, approves or overrides every recommendation |
| Business center staff | Handles routine cases routed to them |
| Agent | Receives routed cases and the ADL copy (production) |
| Underwriting manager | Approves above-authority and referred cases |
| Compliance | Reviews the audit trail and shadow-mode results |

## 9. Dark mode (shadow mode) rollout
How a carrier would adopt this safely:
1. **Shadow:** the agent runs on live cases but changes nothing. Its recommendations are compared with the ADLs underwriters actually issue.
2. **Assist:** once targets are met, underwriters see the recommendation and approve it.
3. **Scale:** more states and stages, as each passes its shadow-mode targets.

What we measure:
| Metric | Meaning | Why it matters |
|---|---|---|
| Agreement rate | The agent matches the underwriter's decision | Overall quality |
| **False adverse** | The agent recommends adverse action, the underwriter didn't | **The worst error**: it harms a customer. Target near zero. |
| False clear | The agent missed an adverse case the underwriter caught | Costs loss ratio |
| Override rate | How often underwriters change the recommendation | Trust |

In the prototype, shadow mode is our labeled synthetic test set: cases with known underwriter decisions.

## 10. Business case (ROI)
```
Manual cost   = volume × minutes per case ÷ 60 × loaded hourly cost
Assisted cost = volume × review minutes ÷ 60 × loaded hourly cost
              + volume × agent cost per case + platform cost
Net saving    = manual cost − assisted cost
```

| Input | Where it comes from |
|---|---|
| ADL volume, manual time per case, loaded hourly cost | The carrier's own figures. We do not publish example numbers |
| Review time with the assistant | Measured in the demo |
| Agent cost per case | **Measured from the prototype's audit log** |
| Target | About 75% less underwriter time per decision |

State the cost basis (onshore or offshore), because it changes the saving. The same formula applies to commercial auto and other underwriting processes.

Other KPIs: notices sent on time (target 100%), reasons with citations (100%), override rate, complaint rate, and customers kept through a less adverse option.

## 11. Out of scope
- Binding, issuing, endorsements, billing and claims handling. Cancellations for nonpayment or at the insured's request
- Sending anything: mail, email, SMS or portal delivery stays with the carrier's systems
- Final pricing (the carrier's rating engine stays in charge)
- All 50 states, and legal interpretation of state law
- Commercial auto renewals and mid-term (roadmap), property, home, life, health
- Credit-based scores and any protected attribute
- Any real, client or production data

## 12. Differentiators
| # | What sets us apart | How we show it in the demo |
|---|---|---|
| 1 | We cover the regulated end: a compliant ADL, not just triage | A non-renewal notice with cited reasons, reason codes and the correct state content |
| 2 | Less adverse option first | "Exclude driver 2 instead of non-renewing" |
| 3 | Domain-correct rules | A not-at-fault accident is ignored; a chargeable one counts |
| 4 | Verified, not just generated | A planted wrong fact is caught and flagged |
| 5 | Guarantees in code, not prompts | An attempt to send or exceed authority is blocked |
| 6 | Rules are data | Switch the state and the notice changes; no code change |
| 7 | Deadline awareness | A case close to its notice deadline jumps the queue |
| 8 | Safe adoption path | Shadow-mode results, including the false-adverse rate |
| 9 | Net ROI with the measured agent cost | A live dashboard from the audit log |
| 10 | One engine, two lines | The same agents triage a commercial auto submission with a different guideline pack |

## 13. Open questions
- [x] Which 2 to 3 states? CT, NY and TX
- [x] Exact ADL volume, time and cost figures removed from all documents (3 Dec 2026)
- [ ] Onshore or offshore cost basis for the ROI?
- [ ] Confirm the manual baseline times with an underwriting expert
- [ ] Microsoft 365 connector or local mock only?

## Team notes
Add your point as a new row. Keep it short.

| Name | Section | Point | Status |
|---|---|---|---|
| | | | |
