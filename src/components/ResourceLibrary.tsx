import React, { useState, useMemo } from "react";
import { 
  FileText, 
  CheckSquare, 
  ShieldCheck, 
  BookOpen, 
  Download, 
  Copy, 
  Check, 
  Search, 
  SlidersHorizontal, 
  ExternalLink, 
  Sparkles, 
  Printer, 
  FileCode, 
  AlertCircle, 
  ChevronRight, 
  RotateCcw,
  Eye,
  Info,
  Clock,
  Layers,
  CheckCircle2,
  FileCheck,
  Briefcase
} from "lucide-react";
import { jsPDF } from "jspdf";
import { ResourceItem, ResourceCategory, ChecklistItem, ResourceVariable } from "../types";

export const RESOURCE_DATABASE: ResourceItem[] = [
  // 1. CHECKLISTS
  {
    id: "checklist-onboarding",
    title: "Client Onboarding & Project Kickoff Checklist",
    category: "checklist",
    badge: "Most Popular",
    description: "The 10-point frictionless onboarding workflow to establish professional authority, secure 50% upfront payment, and prevent early scope misunderstandings.",
    readTime: "5 min execution",
    difficulty: "Beginner",
    nigeriaContextTip: "Never create project WhatsApp groups until the deposit alert has dropped in your bank or Geegpay USD wallet. WhatsApp makes clients casual; formalize the kickoff first via email or client portal.",
    tags: ["Onboarding", "Deposit", "Kickoff", "Client Management"],
    checklistItems: [
      { id: "c1", text: "Signed Master Services Agreement / Proposal received", detail: "Ensure both parties signed or confirmed acceptance in writing." },
      { id: "c2", text: "Minimum 50% Upfront Deposit verified & cleared in bank", detail: "Never write code or launch Figma before deposit alert is confirmed." },
      { id: "c3", text: "Client Onboarding Questionnaire sent & answered", detail: "Collect brand assets, logos, typography, competitor URLs, and core KPI targets." },
      { id: "c4", text: "Dedicated Communication Channel established", detail: "Create a structured Slack channel, WhatsApp Business thread, or email chain with clear response SLAs (e.g. 9 AM - 6 PM WAT)." },
      { id: "c5", text: "Asset & Credential Handoff verified", detail: "Check Figma access, domain DNS access, API keys, CMS logins, or hosting logins securely via 1Password / Bitwarden." },
      { id: "c6", text: "Project Milestones & Timeline published to client", detail: "Send shared Notion board, Trello board, or Google Sheet showing Sprint 1, 2, and Final Review deadlines." },
      { id: "c7", text: "Revisions Policy reiterated explicitly in writing", detail: "Remind client: 2 rounds of consolidated written feedback included; extra rounds billed at hourly/sprint rate." },
      { id: "c8", text: "Designated Single Point of Contact (SPOC) confirmed", detail: "Avoid conflicting feedback from multiple directors. Ensure one decision-maker has final sign-off power." },
      { id: "c9", text: "Kickoff Call (15-min alignment) conducted", detail: "Walk through milestone dates, deliverables format, and next Friday progress report." },
      { id: "c10", text: "Meeting summary with action items logged and emailed", detail: "Send a 3-bullet email summary confirming what was discussed to prevent 'I didn't say so' later." }
    ],
    contentTemplate: `# CLIENT ONBOARDING & PROJECT KICKOFF CHECKLIST
Prepared for: [Client Company Name]
Lead Consultant: [Freelancer or Agency Name]
Project: [Project Name / Deliverables]
Date Initiated: [Current Date]

## 1. PRE-WORK & FINANCIAL SECURITY
- [ ] Master Contractor Agreement or Signed Proposal on file
- [ ] 50% Upfront Deposit payment of [Total Fee / Currency] received and cleared
- [ ] Official Invoice receipt dispatched to client accounting department

## 2. ASSET & INFORMATION GATHERING
- [ ] Creative brief / Technical scope document finalized
- [ ] Brand guidelines, vector logos, font files, and color hex codes received
- [ ] Hosting, CMS, Domain, API credentials transferred securely
- [ ] Target audience persona & competitor references approved

## 3. WORKSPACE & COMMUNICATION SETUP
- [ ] Dedicated project communication channel active (Slack / WhatsApp / Email)
- [ ] Single Point of Contact (SPOC) identified: [Client SPOC Name]
- [ ] Working hours & response expectations confirmed: 9:00 AM - 6:00 PM WAT
- [ ] Asynchronous progress update rhythm scheduled: Every Friday by 4:00 PM WAT

## 4. MILESTONES & DELIVERY GOVERNANCE
- [ ] Milestone 1 (Discovery & First Draft): Target Date [Milestone 1 Date]
- [ ] Milestone 2 (Revisions & Polish): Target Date [Milestone 2 Date]
- [ ] Milestone 3 (Final Delivery & Handoff): Target Date [Milestone 3 Date]
- [ ] Maximum 2 consolidated revision cycles confirmed in writing

---
Signed and Acknowledged by Lead Consultant: [Freelancer or Agency Name]`
  },
  {
    id: "checklist-handoff",
    title: "Project Delivery, Final Invoice & Safe Handoff Checklist",
    category: "checklist",
    badge: "Risk Protection",
    description: "Ensure complete client satisfaction, zero unpaid invoice headaches, and seamless handover of production files and intellectual property.",
    readTime: "4 min execution",
    difficulty: "Intermediate",
    nigeriaContextTip: "Rule of Gold: Only transfer GitHub repository ownership, primary domain DNS rights, or editable Figma Master components AFTER the remaining 50% balance alert clears!",
    tags: ["Handoff", "Final Invoice", "Escrow", "Testimonials"],
    checklistItems: [
      { id: "h1", text: "Pre-Launch Quality & Cross-Device Audit completed", detail: "Test mobile responsiveness (Android + iOS), broken links, page speed, and form submissions." },
      { id: "h2", text: "Client Sign-off & Final Approval received in writing", detail: "Get explicit email sign-off stating deliverables meet agreed scope." },
      { id: "h3", text: "Final Settlement Invoice dispatched", detail: "Issue remaining 50% balance invoice with clear bank transfer / Geegpay USD payment instructions." },
      { id: "h4", text: "100% Payment clearance confirmed before Master Transfer", detail: "Verify funds in account before releasing root administrative privileges." },
      { id: "h5", text: "Master Files packaged & organized cleanly", detail: "Organize vector assets, clean source code folders, documentation README, and export formats." },
      { id: "h6", text: "Loom Video Walkthrough recorded & delivered", detail: "Record a 5-minute Loom video explaining how the client can manage their new website/system." },
      { id: "h7", text: "Ownership & IP Copyright Transfer executed", detail: "Transfer repository/DNS/Figma ownership with signed IP release document." },
      { id: "h8", text: "Testimonial & Case Study Request initiated", detail: "Ask for a 2-sentence LinkedIn/Google review while client excitement is at peak." },
      { id: "h9", text: "Monthly Retainer or Maintenance Pitch presented", detail: "Offer ₦150k - ₦400k/mo ongoing support, optimization, or content maintenance." }
    ],
    contentTemplate: `# PROJECT DELIVERY & FINAL ASSET HANDOFF PROTOCOL
Client: [Client Company Name]
Project: [Project Name / Deliverables]
Lead Consultant: [Freelancer or Agency Name]

## 1. QUALITY ASSURANCE SIGN-OFF
- [ ] All scoped deliverables inspected against original agreement
- [ ] Mobile, tablet, desktop responsiveness verified
- [ ] Written client approval received via email on [Sign-off Date]

## 2. FINANCIAL SETTLEMENT
- [ ] Final balance invoice of [Remaining Balance / Currency] issued
- [ ] Full payment cleared in [Freelancer or Agency Name]'s account
- [ ] Official Paid-in-Full Receipt generated and delivered

## 3. ASSET & CREDENTIAL TRANSFER
- [ ] Production files / repository transferred to client admin email: [Client Email]
- [ ] 5-Minute video walkthrough recording delivered
- [ ] Documentation manual & login credentials handover document provided

## 4. POST-LAUNCH RELATIONSHIP
- [ ] 14-Day complimentary bug-fix window activated (Ends on [Warranty Expiration Date])
- [ ] Video/Written testimonial requested for portfolio showcase
- [ ] Ongoing Monthly Maintenance & Growth Retainer proposal shared

---
Delivered with excellence by: [Freelancer or Agency Name]`
  },
  {
    id: "checklist-power-internet",
    title: "Nigerian Remote Freelancer 99.9% Uptime Resilience Checklist",
    category: "checklist",
    badge: "Nigeria Essential",
    description: "Battle-tested setup checklist to maintain flawless remote operations despite national grid outages, fiber cuts, and fuel price volatility.",
    readTime: "3 min execution",
    difficulty: "Beginner",
    nigeriaContextTip: "International clients do not care about NEPA or undersea cable cuts. When you pitch 'uncompromised availability', your infrastructure backup is your greatest competitive weapon.",
    tags: ["Nigeria", "Infrastructure", "Power", "Internet", "Remote Work"],
    checklistItems: [
      { id: "p1", text: "Primary Power: Pure Sine Wave Inverter + Lithium Battery Setup", detail: "Minimum 1kVA - 2.5kVA inverter with LiFePO4 battery providing 8-14 hours silent run time." },
      { id: "p2", text: "Secondary Power: Low-Noise Generator / Portable Mini Solar Station", detail: "Small generator (I-pass-my-neighbor or 2.5kVA) or EcoFlow portable station for rapid backup." },
      { id: "p3", text: "Emergency Laptop Power Bank (65W - 100W PD Output)", detail: "High-capacity power bank capable of charging modern laptops (MacBook / ThinkPad) for 4-6 hours." },
      { id: "p4", text: "Primary High-Speed ISP: Fiber or 5G Broadband", detail: "FiberOne / ipNX / Spectranet / MTN 5G Router dedicated to main workstation." },
      { id: "p5", text: "Secondary Failover ISP: Separate Mobile Hotspot (Different Telco)", detail: "If primary is MTN 5G, have Airtel or Starlink router loaded with reserve data ready to switch in 30 seconds." },
      { id: "p6", text: "Cloud Auto-Sync & Real-Time Versioning", detail: "Keep all active projects synced to Google Drive / OneDrive / GitHub so you can resume on another device in emergencies." },
      { id: "p7", text: "Noise-Cancelling Headset for High-Stakes Zoom Calls", detail: "Hardware noise cancellation (e.g. Krisp.ai software + Jabra/Anker/AirPods) to eliminate background generator rumble." },
      { id: "p8", text: "Offline Cache of Essential Design & Code Libraries", detail: "Local npm cache, downloaded Google Fonts, and offline icons to keep building during sudden downtime." }
    ],
    contentTemplate: `# NIGERIAN REMOTE FREELANCER 99.9% UPTIME ARCHITECTURE
Freelancer: [Freelancer or Agency Name]
Location: [City / State, Nigeria]

## 1. POWER REDUNDANCY MATRIX
- Primary Power: [Inverter / Solar Capacity, e.g., 2.4kVA Solar Inverter]
- Secondary Power: [Generator / Portable Station Backup]
- Laptop Battery Cushion: Minimum 6 hours continuous unplugged capacity

## 2. TELECOM & CONNECTIVITY REDUNDANCY
- Primary ISP: [Primary Network, e.g., MTN 5G / FiberOne Broadband]
- Failover ISP: [Secondary Network, e.g., Airtel 4G Mifi / Starlink]
- Automated hotspot failover tested within 60 seconds

## 3. CLIENT COMMUNICATIONS GUARANTEE
- Background noise cancellation software active (Krisp.ai enabled)
- Cloud workspace live sync: GitHub / Figma / Google Drive
- 100% punctual delivery commitment regardless of national grid status`
  },

  // 2. CONTRACTS & LEGAL TEMPLATES
  {
    id: "contract-master",
    title: "Master Independent Contractor Agreement (Nigerian & Global)",
    category: "contract",
    badge: "Ironclad Legal",
    description: "Complete, battle-tested freelance contractor agreement featuring 50% upfront commitment, milestone escrow, late payment penalties, and clear IP assignment clauses.",
    readTime: "7 min read",
    difficulty: "Advanced",
    nigeriaContextTip: "Includes specialized currency clauses specifying payments in USD/EUR or NGN at prevailing commercial market rates, with late payment interest protection.",
    tags: ["Contract", "Master Agreement", "Legal", "Deposit", "IP Rights"],
    variables: [
      { key: "FREELANCER_NAME", label: "Your Name / Agency Name", placeholder: "e.g. Adebayo Ogunlesi / GSTECH Digital Solutions", defaultValue: "GSTECH Digital Solutions" },
      { key: "CLIENT_NAME", label: "Client / Company Name", placeholder: "e.g. Apex Global Logistics Ltd", defaultValue: "Apex Global Logistics Ltd" },
      { key: "PROJECT_SCOPE", label: "Project Title & Deliverables", placeholder: "e.g. Custom React Web App & Admin Dashboard", defaultValue: "Custom Mobile-Responsive Web Application & AI Integration" },
      { key: "TOTAL_FEE", label: "Total Project Fee & Currency", placeholder: "e.g. $3,500 USD or ₦2,500,000 NGN", defaultValue: "$3,500 USD" },
      { key: "DEPOSIT_PERCENT", label: "Upfront Deposit Percentage", placeholder: "e.g. 50%", defaultValue: "50%" },
      { key: "REVISIONS_LIMIT", label: "Included Revision Cycles", placeholder: "e.g. 2", defaultValue: "2" },
      { key: "PROJECT_TIMELINE", label: "Estimated Delivery Timeline", placeholder: "e.g. 4 Weeks from deposit receipt", defaultValue: "4 Weeks from deposit clearance" },
      { key: "GOVERNING_LAW", label: "Governing Law / Jurisdiction", placeholder: "e.g. Federal Republic of Nigeria or England & Wales", defaultValue: "Federal Republic of Nigeria" }
    ],
    contentTemplate: `# MASTER INDEPENDENT CONTRACTOR SERVICES AGREEMENT

This Independent Contractor Agreement ("Agreement") is made effective as of **[Current Date]**, by and between:

**SERVICE PROVIDER ("Contractor"):**
[FREELANCER_NAME]
Email: [Freelancer Email]
Address / Jurisdiction: [Freelancer Location / State, Nigeria]

AND

**CLIENT ("Client"):**
[CLIENT_NAME]
Email: [Client Contact Email]
Address / Jurisdiction: [Client Business Address]

---

### 1. SERVICES & DELIVERABLES
Contractor agrees to perform and deliver the professional services described as:
**[PROJECT_SCOPE]** ("Services").
Any modifications, additional features, or structural expansions requested after the signing of this Agreement shall be subject to a written Change Order and additional billing.

### 2. COMPENSATION & PAYMENT TERMS
- **Total Fixed Fee:** [TOTAL_FEE]
- **Upfront Commitment Deposit:** [DEPOSIT_PERCENT] payable immediately upon execution of this Agreement. Work shall commence exclusively upon confirmed clearance of funds.
- **Final Balance:** Remaining balance payable upon presentation of final staging preview and prior to release of root administrative credentials or live deployment.
- **Late Payment Penalty:** Overdue invoices shall accrue a late fee of 2.5% per week on all outstanding balances until fully settled.

### 3. REVISIONS & QUALITY ASSURANCE
- Contractor includes up to **[REVISIONS_LIMIT] rounds of consolidated written revisions**.
- A "round of revisions" consists of a single compiled list of adjustments requested within 5 business days of deliverable submission.
- Revisions exceeding the agreed rounds or diverging from the initial scope shall be billed at the standard rate of $65 USD / ₦50,000 NGN per hour.

### 4. INTELLECTUAL PROPERTY & COPYRIGHT
- **Conditional Transfer:** Contractor retains sole and exclusive worldwide copyright and intellectual property rights in all custom deliverables, code, designs, and assets created until **100% of all agreed compensation is cleared in full**.
- Upon receipt of full and final settlement, Contractor assigns to Client all rights, title, and interest in the finalized deliverables.
- Contractor retains the irrevocable right to display non-confidential project artifacts, case studies, and visual previews in Contractor's promotional portfolio.

### 5. INDEPENDENT CONTRACTOR STATUS
Contractor acts solely as an independent consultant. Nothing in this Agreement creates an employer-employee, partnership, or joint venture relationship. Contractor is solely responsible for Contractor's own tax liabilities, insurances, and operating tools.

### 6. TERMINATION & CANCELLATION KILL FEE
- Either party may terminate this Agreement upon 7 days written notice.
- If Client terminates the project before completion, Contractor shall retain the upfront deposit as a non-refundable kill fee to compensate for reserved calendar bandwidth and initial discovery execution.

### 7. GOVERNING LAW & DISPUTE RESOLUTION
This Agreement shall be governed and interpreted under the laws of **[GOVERNING_LAW]**. Any disputes arising shall first be submitted to good-faith mediation before formal arbitration.

---

**IN WITNESS WHEREOF**, the parties have executed this Master Agreement as of the date first written above.

**For Contractor:**
Signature: ___________________________
Name: [FREELANCER_NAME]
Date: [Current Date]

**For Client:**
Signature: ___________________________
Name: Authorized Representative ([CLIENT_NAME])
Date: ___________________________`
  },
  {
    id: "contract-retainer",
    title: "Monthly Retainer & Service Level Agreement (SLA)",
    category: "contract",
    badge: "Predictable Cashflow",
    description: "Lock in recurring monthly revenue with clear monthly hour caps, guaranteed turnaround SLA, emergency support rates, and rollover restrictions.",
    readTime: "6 min read",
    difficulty: "Intermediate",
    nigeriaContextTip: "Retainers are the holy grail of escaping the Nigerian freelancer feast-and-famine cycle. Include strict no-rollover clauses so clients don't stockpile 50 hours into one nightmare week.",
    tags: ["Retainer", "Recurring Income", "SLA", "Contracts", "Agency"],
    variables: [
      { key: "FREELANCER_NAME", label: "Your Name / Agency Name", placeholder: "e.g. GSTECH Media Labs", defaultValue: "GSTECH Media Labs" },
      { key: "CLIENT_NAME", label: "Client / Company Name", placeholder: "e.g. VentureScale Fintech Ltd", defaultValue: "VentureScale Fintech Ltd" },
      { key: "MONTHLY_FEE", label: "Monthly Retainer Fee", placeholder: "e.g. $1,500 USD/mo or ₦650,000 NGN/mo", defaultValue: "$1,500 USD / Month" },
      { key: "HOURS_ALLOCATION", label: "Dedicated Hours / Scope per Month", placeholder: "e.g. 25 Hours or 8 Video Deliverables", defaultValue: "25 Dedicated Hours / Month" },
      { key: "RESPONSE_SLA", label: "Guaranteed Response Time", placeholder: "e.g. Within 24 Business Hours", defaultValue: "Within 12 to 24 Business Hours" }
    ],
    contentTemplate: `# MONTHLY RETAINER & ONGOING SERVICE LEVEL AGREEMENT (SLA)

**Agreement Date:** [Current Date]
**Contractor:** [FREELANCER_NAME]
**Client:** [CLIENT_NAME]

### 1. PURPOSE & SCOPE OF RETAINER
Client engages Contractor on a monthly recurring retainer basis to provide high-priority, dedicated professional services up to **[HOURS_ALLOCATION]** per calendar month.

### 2. MONTHLY FEE & BILLING SCHEDULE
- **Retainer Investment:** **[MONTHLY_FEE]** billed in advance on the 1st day of each billing cycle.
- **Payment Grace Period:** 5 calendar days. If retainer payment is not settled by the 5th, dedicated service bandwidth shall be paused immediately until payment clearance.
- **Overage Hours:** Additional hours requested beyond the allocated retainer threshold shall be billed at the discounted retainer rate of $60 USD / ₦45,000 NGN per hour.

### 3. ALLOCATION & NO-ROLLOVER POLICY
- Retainer capacity is reserved specifically for Client each month. Unused hours do **not** roll over to subsequent months.
- Client is encouraged to schedule tasks proactively throughout the month.

### 4. SERVICE LEVEL AGREEMENT (SLA) & TURNAROUND
- **Standard Task Response Time:** [RESPONSE_SLA].
- **Emergency / Urgent Requests (Sub-6 Hours):** Subject to Contractor availability and a 1.5x urgency multiplier.
- **Communication Hours:** Monday through Friday, 9:00 AM - 6:00 PM WAT.

### 5. DURATION & TERMINATION
This Agreement operates on a month-to-month rolling basis. Either party may cancel the retainer by providing a minimum of **30 days written notice** prior to the next billing cycle.

---
**Agreed by Contractor:** [FREELANCER_NAME]
**Agreed by Client:** [CLIENT_NAME]`
  },
  {
    id: "contract-nda",
    title: "Mutual Non-Disclosure Agreement (NDA)",
    category: "contract",
    badge: "Confidentiality",
    description: "Standard mutual confidentiality agreement to protect proprietary algorithms, business models, client data, and early-stage startup trade secrets.",
    readTime: "5 min read",
    difficulty: "Beginner",
    nigeriaContextTip: "Signing an NDA increases trust dramatically with foreign founders who fear IP theft. Always use a 'Mutual' NDA so your own proprietary scripts and workflows are also shielded.",
    tags: ["NDA", "Confidentiality", "Legal", "Startups"],
    variables: [
      { key: "PARTY_A", label: "Party A (Freelancer / Consultant)", placeholder: "e.g. GSTECH Engineering", defaultValue: "GSTECH Engineering" },
      { key: "PARTY_B", label: "Party B (Client / Company)", placeholder: "e.g. Horizon Digital Inc.", defaultValue: "Horizon Digital Inc." }
    ],
    contentTemplate: `# MUTUAL NON-DISCLOSURE & CONFIDENTIALITY AGREEMENT

This Mutual Non-Disclosure Agreement ("NDA") is entered into as of **[Current Date]**, by and between **[PARTY_A]** and **[PARTY_B]**.

### 1. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" refers to all non-public technical, commercial, financial, and strategic information disclosed by either party, whether orally or in written/electronic form, including source code, database architectures, customer lists, pricing strategies, and product roadmaps.

### 2. OBLIGATIONS OF RECEIVING PARTY
The receiving party agrees to:
- Maintain strict confidentiality using the same degree of care used for its own confidential assets (not less than reasonable care).
- Use Confidential Information solely for evaluating or executing the agreed business engagement.
- Restrict disclosure solely to employees, subcontractors, or advisors who have a direct need-to-know and are bound by equivalent obligations.

### 3. EXCLUSIONS FROM CONFIDENTIALITY
Confidentiality obligations do not apply to information that:
- Is or becomes publicly known through no breach by receiving party;
- Was already known to receiving party prior to disclosure without restriction;
- Is independently developed without reference to disclosing party's materials;
- Is required to be disclosed by competent court order or regulatory authority.

### 4. DURATION OF OBLIGATION
The confidentiality obligations under this Agreement shall remain binding for a period of **two (2) years** following the date of disclosure.

---
**Party A:** [PARTY_A] | Date: [Current Date]
**Party B:** [PARTY_B] | Date: [Current Date]`
  },

  // 3. STANDARD OPERATING PROCEDURES (SOPs)
  {
    id: "sop-cold-outreach",
    title: "SOP: High-Ticket Cold Outreach to Closed Deal",
    category: "sop",
    badge: "Revenue Engine",
    description: "The complete standard operating procedure for prospecting, sending non-spam value audits, booking 20-minute discovery calls, and closing deals.",
    readTime: "8 min guide",
    difficulty: "Intermediate",
    nigeriaContextTip: "Never send generic 'Hello sir, kindly check my portfolio' messages on LinkedIn or WhatsApp. Lead with a free 60-second video audit identifying a specific revenue leak.",
    tags: ["SOP", "Cold Outreach", "Lead Gen", "Sales", "WhatsApp"],
    contentTemplate: `# STANDARD OPERATING PROCEDURE (SOP)
## HIGH-TICKET OUTREACH & CLIENT ACQUISITION PROTOCOL

**Author:** [Freelancer or Agency Name]
**Objective:** Predictably generate 3-5 qualified discovery calls weekly from cold prospects.

---

### STAGE 1: PROSPECT QUALIFICATION (TIME: 10 MINS / PROSPECT)
1. **Identify Decision-Maker:** Find the Founder, CEO, VP of Growth, or Head of Marketing on LinkedIn or company website.
2. **Confirm Revenue Capability:** Verify company has 5+ employees or active digital ad spend. (Avoid broke startups).
3. **Pinpoint the 1 Obvious Headache:**
   - E.g., Broken mobile UI, slow page load speed, sluggish Instagram conversion rate, outdated copywriting.

---

### STAGE 2: THE 90-SECOND VALUE AUDIT (LOOM OR SCREENSHOT)
1. Record a 60-90 second personalized Loom video (or capture an annotated screenshot).
2. **Hook (0-15s):** "Hey [First Name], noticed your checkout page takes 6.2s to load on mobile in Lagos/London—calculated you could be dropping 30% of buyers."
3. **Proof (15-60s):** Show exactly what element is failing and the exact 2-step fix.
4. **No-Pressure Call to Action (60-90s):** "I drafted a 1-page wireframe showing how to streamline this. Would you like me to send it over free of charge?"

---

### STAGE 3: THE 3-TOUCH CADENCE
- **Day 1 (Initial Message):** Short punchy hook + Value Audit link.
- **Day 3 (Insight Bump):** "Hey [First Name], also noticed competitor [Competitor Name] just revamped their flow. Thought you might find this interesting."
- **Day 7 (Break-up & Permission):** "Hey [First Name], assuming you have internal hands fixing this already. Let me know if you'd like the asset link before I archive it."

---

### STAGE 4: DISCOVERY CALL CONVERSION
Once they reply with interest:
- "Great! Let's do a quick 15-min walkthrough on Google Meet so you can implement this with your team immediately. Does Thursday 2 PM or Friday 11 AM WAT work better for you?"
- Send Google Calendar invite immediately with Meet link.`
  },
  {
    id: "sop-discovery-call",
    title: "SOP: 20-Minute High-Converting Discovery Call",
    category: "sop",
    badge: "Sales Mastery",
    description: "Step-by-step psychological framework to control the conversation, diagnose client financial pain, anchor premium pricing, and secure commitment.",
    readTime: "6 min guide",
    difficulty: "Advanced",
    nigeriaContextTip: "Never quote your price within the first 10 minutes. If the client asks 'How much do you charge?', reply: 'It depends on your current bottleneck. Let me ask 3 quick questions first so I don't overquote you.'",
    tags: ["SOP", "Discovery Call", "Sales", "Negotiation"],
    contentTemplate: `# STANDARD OPERATING PROCEDURE (SOP)
## THE 20-MINUTE HIGH-CONVERTING DISCOVERY CALL FRAMEWORK

**Goal:** Diagnose the client's commercial bottleneck and anchor a ₦500k - ₦5M / $1k - $10k engagement.

---

### PHASE 1: FRAME CONTROL & AGENDA SETTING (0:00 - 3:00)
- "Thanks for jumping on, [Client Name]. The goal for our 20 minutes today is simple: I want to understand your current growth targets, see where the current workflow is stalling, and if we're a match, I'll map out the exact solution. If not, I'll point you to the best free resource. Fair enough?"

### PHASE 2: PAIN & FINANCIAL EXCAVATION (3:00 - 12:00)
Ask the 4 Diagnostic Questions:
1. **Current Reality:** "Where are you currently losing the most time or customers in this process?"
2. **Financial Consequence:** "What is that bottleneck costing your business each month in lost sales or team frustration?"
3. **Ideal Future:** "If we solve this completely over the next 30 days, what does success look like for your revenue?"
4. **Urgency:** "Why is fixing this an urgent priority right now instead of 6 months from now?"

### PHASE 3: VALUE ANCHORING & PROPOSAL PREVIEW (12:00 - 17:00)
- Summarize their exact words back to them:
  *"So if I heard you correctly, you're currently losing roughly $4,000 every month because your current system is manual. If we build an automated pipeline that saves 20 hours a week and doubles conversion, that pays for itself in 60 days."*
- Outline the 3-phase delivery roadmap.

### PHASE 4: SECURING NEXT ACTION (17:00 - 20:00)
- "I will prepare a 2-page custom Blueprint with two investment tiers ($1,500 core vs. $3,000 scale). Let's lock in our review call for Friday at 11 AM to finalize kickoff."`
  },
  {
    id: "sop-revisions",
    title: "SOP: Revisions Management & Scope Creep Containment",
    category: "sop",
    badge: "Sanity Saver",
    description: "Standard operating rules and scripted email templates to gracefully push back against unreasonable client changes, free feature requests, and endless delays.",
    readTime: "5 min guide",
    difficulty: "Intermediate",
    nigeriaContextTip: "When a Nigerian client says 'Just add one small button and change the whole dashboard', do not get angry. Use the 'Yes, and here is the price' method.",
    tags: ["SOP", "Scope Creep", "Revisions", "Client Relations"],
    contentTemplate: `# STANDARD OPERATING PROCEDURE (SOP)
## SCOPE CREEP & REVISION CONTAINMENT PROTOCOL

**Objective:** Maintain project profitability and prevent 50+ hours of unpaid custom adjustments.

---

### 1. THE GOLDEN RULES OF REVISIONS
- **Rule 1:** Revisions must be consolidated in writing (Google Doc / Notion / Markup tool). No 20 scattered WhatsApp voice notes!
- **Rule 2:** Maximum 2 consolidated revision rounds included per deliverable milestone.
- **Rule 3:** A revision means refining existing agreed features, NOT inventing new features.

---

### 2. SCRIPT: WHEN CLIENT REQUESTS UNREASONABLE EXTRA FEATURES
> *"Hi [Client Name], love that idea! That feature will definitely add great value to your users. Since it sits outside our original agreed Project Scope, I can easily build it as an Add-on Phase immediately after our v1 launch for an additional [Amount in NGN/USD]. Would you like me to add this to a Change Order, or shall we prioritize our current launch deadline first?"*

---

### 3. SCRIPT: WHEN CLIENT ASKS FOR 4TH ROUND OF REVISIONS
> *"Hi [Client Name], we have successfully completed the 2 complimentary revision cycles included in our Master Agreement. We can certainly continue polishing! Additional hours are billed at our standard rate of [Rate/hr]. Let me know if you approve 3 additional hours to execute these remaining adjustments."*`
  },
  {
    id: "sop-international-payments",
    title: "SOP: Multi-Currency Invoicing via Geegpay / Grey / Domiciliary",
    category: "sop",
    badge: "Forex Arbitrage",
    description: "Standard operating process for setting up virtual US/UK routing accounts, creating compliant international invoices, and cashing out safely to local banks.",
    readTime: "7 min guide",
    difficulty: "Beginner",
    nigeriaContextTip: "Never put words like 'Crypto' or suspicious terms in foreign bank wire memos. Use 'Digital Marketing Consulting' or 'Software Development Services' for fast, clean processing.",
    tags: ["SOP", "Invoicing", "USD", "Geegpay", "Grey", "Remittance"],
    contentTemplate: `# STANDARD OPERATING PROCEDURE (SOP)
## MULTI-CURRENCY INTERNATIONAL INVOICING & FX CONVERSION

**Objective:** Receive USD, GBP, and EUR payments smoothly from international clients into Nigerian accounts without high fees or banking holds.

---

### STEP 1: VIRTUAL FOREIGN ACCOUNT PROVISIONING
1. Create and verify a business/individual account on:
   - **Geegpay.africa** (Virtual USD/GBP/EUR Account)
   - **Grey.co** (Virtual US ACH & UK Sort Code)
   - **Payoneer.com** (Global receiving account)
2. Retrieve your Account Number, Routing/ABA Number, and Beneficiary Name.

---

### STEP 2: PROFESSIONAL INVOICE CREATION
Every invoice sent to a US/UK/European client MUST contain:
- Unique Invoice Number (e.g. \`INV-2026-004\`)
- Issue Date & Due Date (Net 0 or Net 7)
- Service Description (e.g., "Web Application Engineering Milestone 1")
- Exact Virtual Bank Routing Details (Beneficiary Name, Bank Name, Routing Number, Account Number)
- Secondary Payment Link (Stripe payment link or card checkout URL if applicable)

---

### STEP 3: FX CONVERSION & WITHDRAWAL PROTOCOL
- Once client USD wire clears in Geegpay/Grey:
  1. Check the real-time conversion rate on the dashboard.
  2. Swap USD to NGN at competitive rates, or withdraw directly to a local Domiciliary USD Bank Account.
  3. Transfer NGN to your local commercial bank (GTBank, Zenith, Access, Kuda, Moniepoint) in under 5 minutes.`
  }
];

interface ResourceLibraryProps {
  userSkill?: string;
  onSelectResource?: (resource: ResourceItem) => void;
}

export const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ userSkill = "Freelancer" }) => {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeResource, setActiveResource] = useState<ResourceItem>(RESOURCE_DATABASE[0]);
  const [activeViewMode, setActiveViewMode] = useState<"preview" | "customize" | "interactive_checklist">("preview");
  
  // Custom Variables State
  const [customVariables, setCustomVariables] = useState<{ [key: string]: string }>({
    FREELANCER_NAME: "GSTECH Digital Solutions",
    CLIENT_NAME: "Acme Enterprises Inc.",
    PROJECT_SCOPE: `${userSkill || "Digital Services"} & Growth Engineering`,
    TOTAL_FEE: "$3,500 USD",
    DEPOSIT_PERCENT: "50%",
    REVISIONS_LIMIT: "2",
    PROJECT_TIMELINE: "3-4 Weeks from deposit",
    GOVERNING_LAW: "Federal Republic of Nigeria",
    MONTHLY_FEE: "$1,500 USD / Month",
    HOURS_ALLOCATION: "25 Dedicated Hours / Month",
    RESPONSE_SLA: "Within 12-24 Business Hours",
    PARTY_A: "GSTECH Digital Solutions",
    PARTY_B: "Acme Enterprises Inc."
  });

  // Checklist interactive tick states (saved in memory / local state)
  const [checkedItems, setCheckedItems] = useState<{ [resourceId: string]: { [itemId: string]: boolean } }>({});
  const [copySuccess, setCopySuccess] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  // Filtered resources
  const filteredResources = useMemo(() => {
    return RESOURCE_DATABASE.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle variable change
  const handleVariableChange = (key: string, value: string) => {
    setCustomVariables((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  // Compile final text with replaced variables
  const compiledContent = useMemo(() => {
    if (!activeResource) return "";
    let content = activeResource.contentTemplate;
    
    // Replace standard variables
    Object.entries(customVariables).forEach(([key, val]) => {
      const regex = new RegExp(`\\[${key}\\]`, "g");
      content = content.replace(regex, val || `[${key}]`);
    });

    // Replace other common placeholders
    const currentDate = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    content = content.replace(/\[Current Date\]/g, currentDate);
    content = content.replace(/\[Freelancer or Agency Name\]/g, customVariables.FREELANCER_NAME || "GSTECH Digital");
    content = content.replace(/\[Client Company Name\]/g, customVariables.CLIENT_NAME || "Client Corp");
    content = content.replace(/\[Project Name \/ Deliverables\]/g, customVariables.PROJECT_SCOPE || `${userSkill} Project`);

    return content;
  }, [activeResource, customVariables, userSkill]);

  // Toggle checklist item
  const toggleCheckItem = (resourceId: string, itemId: string) => {
    setCheckedItems((prev) => {
      const resChecks = prev[resourceId] || {};
      return {
        ...prev,
        [resourceId]: {
          ...resChecks,
          [itemId]: !resChecks[itemId]
        }
      };
    });
  };

  // Reset checklist
  const resetChecklist = (resourceId: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [resourceId]: {}
    }));
  };

  // Copy compiled text to clipboard
  const copyToClipboard = () => {
    if (!compiledContent) return;
    navigator.clipboard.writeText(compiledContent);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2500);
  };

  // Download as Markdown / Plain Text
  const downloadMarkdown = () => {
    if (!compiledContent) return;
    const blob = new Blob([compiledContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeResource.id}-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadNotice("Markdown (.md) downloaded successfully!");
    setTimeout(() => setDownloadNotice(null), 3000);
  };

  // Download styled PDF with jsPDF
  const downloadPDF = () => {
    try {
      const doc = new jsPDF({
        unit: "mm",
        format: "a4",
        orientation: "portrait"
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 18;
      const maxLineWidth = pageWidth - margin * 2;

      // Header Banner
      doc.setFillColor(6, 78, 59); // Emerald 900
      doc.rect(0, 0, pageWidth, 28, "F");

      // Gold Accent Line
      doc.setFillColor(245, 158, 11); // Amber 500
      doc.rect(0, 28, pageWidth, 2, "F");

      // Title in Header
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("GSTECH SKILL-TO-INCOME RESOURCE VAULT", margin, 14);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(209, 250, 229);
      doc.text(`${activeResource.title.toUpperCase()} • ${activeResource.category.toUpperCase()}`, margin, 21);

      let currentY = 38;

      // Document Title Box
      doc.setTextColor(15, 23, 42); // Slate 900
      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.text(activeResource.title, margin, currentY);
      currentY += 7;

      // Meta badge info
      doc.setFont("helvetica", "italic");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(`Difficulty: ${activeResource.difficulty} | Read Time: ${activeResource.readTime} | Generated: ${new Date().toLocaleDateString()}`, margin, currentY);
      currentY += 8;

      // Divider line
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, currentY, pageWidth - margin, currentY);
      currentY += 7;

      // Split lines and write text
      const cleanText = compiledContent.replace(/#+\s?/g, "").replace(/\*\*/g, "");
      const lines = cleanText.split("\n");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);

      for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i];

        if (currentY > pageHeight - 20) {
          doc.addPage();
          currentY = 20;
        }

        if (rawLine.trim() === "") {
          currentY += 4;
          continue;
        }

        const isHeading = rawLine.startsWith("1.") || rawLine.startsWith("2.") || rawLine.startsWith("3.") || rawLine.startsWith("4.") || rawLine.startsWith("5.") || rawLine.startsWith("6.") || rawLine.toUpperCase() === rawLine && rawLine.length > 5 && rawLine.length < 50;

        if (isHeading) {
          currentY += 2;
          doc.setFont("helvetica", "bold");
          doc.setTextColor(6, 95, 70); // Deep green
          doc.setFontSize(11);
        } else {
          doc.setFont("helvetica", "normal");
          doc.setTextColor(30, 41, 59);
          doc.setFontSize(9.5);
        }

        const wrappedLines = doc.splitTextToSize(rawLine, maxLineWidth);
        doc.text(wrappedLines, margin, currentY);
        currentY += wrappedLines.length * 4.8;
      }

      // Footer
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text(`GSTECH Skill-To-Income App • Empowered by Coach Chiazor • Page ${p} of ${totalPages}`, margin, pageHeight - 8);
      }

      doc.save(`${activeResource.id}-document.pdf`);
      setDownloadNotice("High-Quality PDF generated & downloaded!");
      setTimeout(() => setDownloadNotice(null), 3000);
    } catch (e) {
      console.error("PDF generation error:", e);
      setDownloadNotice("Error generating PDF. You can use Markdown or Copy to Clipboard instead.");
      setTimeout(() => setDownloadNotice(null), 4000);
    }
  };

  // Calculate checklist completion %
  const currentCheckedCount = Object.values(checkedItems[activeResource?.id] || {}).filter(Boolean).length;
  const totalCheckItems = activeResource?.checklistItems?.length || 0;
  const progressPercent = totalCheckItems > 0 ? Math.round((currentCheckedCount / totalCheckItems) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in" id="resource-library-vault">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950/60 via-slate-950 to-amber-950/30 border border-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 w-60 h-60 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 -ml-16 -mb-16 w-60 h-60 rounded-full bg-amber-500/5 blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              GSTECH PRO FREELANCE OPERATING SYSTEM
            </div>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-display font-black text-white tracking-tight [text-wrap:balance]">
              Freelancer <span className="bg-gradient-to-r from-emerald-400 via-emerald-200 to-amber-300 bg-clip-text text-transparent">Resource Library</span> & Legal Vault
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              Protect your revenue, command premium rates, and enforce seamless execution with downloadable checklists, ironclad contract templates, and standard operating procedures crafted specifically for Nigerian and international remote talents.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-3.5 sm:p-4 rounded-2xl shrink-0 flex flex-row md:flex-col items-center justify-between md:justify-center text-left md:text-center gap-3 md:gap-1 md:w-56 shadow-inner">
            <div className="flex items-center md:flex-col gap-2.5 md:gap-1">
              <span className="text-2xl">📚</span>
              <div>
                <span className="block text-xs font-bold text-white font-display">100% Production Ready</span>
                <span className="block text-[10px] text-emerald-400 font-mono">PDF • Markdown • Copy</span>
              </div>
            </div>
            <div className="md:pt-2 md:w-full md:border-t border-slate-800 flex flex-col md:flex-row justify-around text-[10px] text-slate-400 text-right md:text-center shrink-0">
              <span>{RESOURCE_DATABASE.length} Docs</span>
              <span className="hidden md:inline">•</span>
              <span>Fill-in Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Download Alert Toast */}
      {downloadNotice && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center justify-between animate-fade-in shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{downloadNotice}</span>
          </div>
          <button 
            onClick={() => setDownloadNotice(null)}
            className="text-slate-400 hover:text-white text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Grid: Left Catalog / Selector + Right Document Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Filter and Resource List (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Search & Category Filter Box */}
          <div className="bg-slate-955 border border-slate-900 rounded-2xl p-4 space-y-3">
            
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search contracts, checklists, SOPs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                id="resource-search-input"
              />
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2.5 text-[10px] text-slate-400 hover:text-white bg-slate-800 px-1.5 py-0.5 rounded"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pt-1">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`shrink-0 min-h-[40px] whitespace-nowrap text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-emerald-500 text-slate-950 font-black shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80"
                }`}
                id="category-pill-all"
              >
                All ({RESOURCE_DATABASE.length})
              </button>
              <button
                onClick={() => setSelectedCategory("checklist")}
                className={`shrink-0 min-h-[40px] whitespace-nowrap text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === "checklist"
                    ? "bg-emerald-500 text-slate-950 font-black shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80"
                }`}
                id="category-pill-checklist"
              >
                <CheckSquare className="w-3 h-3" />
                Checklists
              </button>
              <button
                onClick={() => setSelectedCategory("contract")}
                className={`shrink-0 min-h-[40px] whitespace-nowrap text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === "contract"
                    ? "bg-amber-400 text-slate-950 font-black shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80"
                }`}
                id="category-pill-contract"
              >
                <FileText className="w-3 h-3" />
                Contracts
              </button>
              <button
                onClick={() => setSelectedCategory("sop")}
                className={`shrink-0 min-h-[40px] whitespace-nowrap text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === "sop"
                    ? "bg-emerald-500 text-slate-950 font-black shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80"
                }`}
                id="category-pill-sop"
              >
                <BookOpen className="w-3 h-3" />
                SOPs
              </button>
            </div>
          </div>

          {/* Resource List Items */}
          <div className="space-y-2.5 max-h-[340px] lg:max-h-[750px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800" id="resource-list-container">
            {filteredResources.length === 0 ? (
              <div className="bg-slate-950 border border-slate-900 p-8 rounded-2xl text-center space-y-2">
                <span className="text-2xl">🔍</span>
                <p className="text-xs text-slate-300 font-bold">No resources found</p>
                <p className="text-[11px] text-slate-500">Try adjusting your search query or switching categories.</p>
              </div>
            ) : (
              filteredResources.map((item) => {
                const isSelected = activeResource.id === item.id;
                const isChecklist = item.category === "checklist";
                const isContract = item.category === "contract";
                const isSop = item.category === "sop";

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setActiveResource(item);
                      if (item.category === "checklist" && activeViewMode === "customize") {
                        setActiveViewMode("interactive_checklist");
                      }
                      if (typeof window !== "undefined" && window.innerWidth < 1024) {
                        document.getElementById("resource-workspace-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left relative overflow-hidden group ${
                      isSelected
                        ? "bg-gradient-to-r from-emerald-950/40 to-slate-900 border-emerald-500/60 shadow-lg shadow-emerald-950/40"
                        : "bg-slate-955 hover:bg-slate-900/90 border-slate-900 hover:border-slate-800 text-slate-300"
                    }`}
                    id={`resource-card-${item.id}`}
                  >
                    {isSelected && (
                      <div className="absolute top-0 left-0 bottom-0 w-1 bg-emerald-400"></div>
                    )}
                    
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                        isContract
                          ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                          : isChecklist
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                          : "bg-sky-500/10 text-sky-300 border-sky-500/30"
                      }`}>
                        {item.category.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {item.readTime}
                      </span>
                    </div>

                    <h4 className={`font-display font-bold text-xs sm:text-sm line-clamp-1 group-hover:text-white transition-colors ${
                      isSelected ? "text-white font-black" : "text-slate-200"
                    }`}>
                      {item.title}
                    </h4>

                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-snug">
                      {item.description}
                    </p>

                    <div className="mt-3 flex items-center justify-between text-[10px] pt-2 border-t border-slate-900">
                      <span className="text-slate-500">Level: <strong className="text-slate-400">{item.difficulty}</strong></span>
                      <div className="flex items-center gap-1 text-emerald-400 font-bold group-hover:translate-x-0.5 transition-transform">
                        <span>View Document</span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Interactive Document Workspace (8 cols) */}
        <div className="lg:col-span-8 space-y-4 min-w-0" id="resource-workspace-panel">
          
          {/* Active Resource Card Header */}
          <div className="bg-slate-955 border border-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 relative overflow-hidden shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-900">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    {activeResource.category.toUpperCase()} TEMPLATE
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    {activeResource.badge}
                  </span>
                </div>
                <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight">
                  {activeResource.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
                  {activeResource.description}
                </p>
              </div>

              {/* Action Buttons: PDF, Markdown, Copy */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={downloadPDF}
                  className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-3.5 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-950/40 cursor-pointer"
                  title="Download polished printable PDF document"
                  id="btn-download-pdf"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF Document</span>
                </button>
                <button
                  onClick={downloadMarkdown}
                  className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs px-3 py-2.5 rounded-xl transition-all cursor-pointer"
                  title="Download Markdown (.md) file for Notion / Docs"
                  id="btn-download-md"
                >
                  <FileCode className="w-3.5 h-3.5 text-slate-400" />
                  <span>.MD</span>
                </button>
                <button
                  onClick={copyToClipboard}
                  className={`flex items-center gap-1.5 text-xs px-3 py-2.5 rounded-xl transition-all border font-bold cursor-pointer ${
                    copySuccess
                      ? "bg-emerald-950/60 border-emerald-500 text-emerald-300"
                      : "bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800"
                  }`}
                  title="Copy full document text to clipboard"
                  id="btn-copy-clipboard"
                >
                  {copySuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Nigeria Context Tip Box from Coach Chiazor */}
            <div className="mt-4 p-3.5 bg-emerald-950/20 border border-emerald-800/30 rounded-2xl flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-sm">
                👨🏾‍💼
              </div>
              <div className="space-y-0.5 text-xs">
                <span className="font-bold text-emerald-300 block">Coach Chiazor's Tactical Advice:</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">{activeResource.nigeriaContextTip}</p>
              </div>
            </div>

            {/* Workspace View Mode Switcher */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-900 pt-4 gap-3">
              <div className="flex flex-nowrap overflow-x-auto no-scrollbar max-w-full items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-900">
                <button
                  onClick={() => setActiveViewMode("preview")}
                  className={`shrink-0 whitespace-nowrap min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeViewMode === "preview"
                      ? "bg-emerald-500 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  id="view-mode-preview"
                >
                  <Eye className="w-3 h-3" />
                  <span>Document View</span>
                </button>

                {activeResource.variables && activeResource.variables.length > 0 && (
                  <button
                    onClick={() => setActiveViewMode("customize")}
                    className={`shrink-0 whitespace-nowrap min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeViewMode === "customize"
                        ? "bg-amber-400 text-slate-950 font-black shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                    id="view-mode-customize"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Customizer ({activeResource.variables.length})</span>
                  </button>
                )}

                {activeResource.category === "checklist" && activeResource.checklistItems && (
                  <button
                    onClick={() => setActiveViewMode("interactive_checklist")}
                    className={`shrink-0 whitespace-nowrap min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeViewMode === "interactive_checklist"
                        ? "bg-emerald-500 text-slate-950 font-black shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                    id="view-mode-interactive"
                  >
                    <CheckSquare className="w-3 h-3" />
                    <span>Checklist ({currentCheckedCount}/{totalCheckItems})</span>
                  </button>
                )}
              </div>

              {/* Tags */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {activeResource.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* VIEW MODE 1: CUSTOMIZER (FILL IN THE BLANKS) */}
          {activeViewMode === "customize" && activeResource.variables && (
            <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 space-y-4 animate-fade-in" id="customizer-panel">
              <div className="flex items-center justify-between pb-3 border-b border-slate-900">
                <div className="space-y-0.5">
                  <h4 className="font-display font-black text-base text-white flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                    Instant Contract & SOP Customizer
                  </h4>
                  <p className="text-xs text-slate-400">
                    Fill out your specific agreement terms below. All placeholders inside the document will automatically sync in real time!
                  </p>
                </div>
                <button
                  onClick={() => setActiveViewMode("preview")}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-emerald-950/40 border border-emerald-800/40 px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  View Live Document →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeResource.variables.map((v) => (
                  <div key={v.key} className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-300 font-display uppercase tracking-wider">
                      {v.label}
                    </label>
                    <input
                      type="text"
                      placeholder={v.placeholder}
                      value={customVariables[v.key] || ""}
                      onChange={(e) => handleVariableChange(v.key, e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-slate-100 focus:outline-none focus:border-amber-400 transition-colors font-medium"
                      id={`input-var-${v.key}`}
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-900 flex justify-between items-center text-xs">
                <span className="text-slate-400">
                  ✨ Values are auto-applied to PDF and Copy downloads.
                </span>
                <button
                  onClick={() => {
                    const defaults: any = {};
                    activeResource.variables?.forEach(v => defaults[v.key] = v.defaultValue);
                    setCustomVariables(prev => ({ ...prev, ...defaults }));
                  }}
                  className="text-slate-400 hover:text-slate-200 text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset to Defaults
                </button>
              </div>
            </div>
          )}

          {/* VIEW MODE 2: INTERACTIVE CHECKLIST MODE */}
          {activeViewMode === "interactive_checklist" && activeResource.checklistItems && (
            <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 space-y-5 animate-fade-in" id="interactive-checklist-panel">
              <div className="flex items-center justify-between pb-3 border-b border-slate-900 flex-wrap gap-3">
                <div>
                  <h4 className="font-display font-black text-base text-white flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                    Live Project Execution Checklist
                  </h4>
                  <p className="text-xs text-slate-400">
                    Tick off each phase as you execute. Your progress is tracked in real-time.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-800/40">
                    {progressPercent}% Completed ({currentCheckedCount}/{totalCheckItems})
                  </span>
                  <button
                    onClick={() => resetChecklist(activeResource.id)}
                    className="text-[11px] text-slate-400 hover:text-slate-200 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer flex items-center gap-1"
                    title="Reset all checkboxes"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-300 h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>

              {/* Checklist Items */}
              <div className="space-y-2.5">
                {activeResource.checklistItems.map((item, idx) => {
                  const isChecked = Boolean(checkedItems[activeResource.id]?.[item.id]);
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleCheckItem(activeResource.id, item.id)}
                      className={`p-3.5 rounded-2xl border transition-all duration-150 cursor-pointer flex items-start gap-3.5 select-none ${
                        isChecked
                          ? "bg-emerald-950/15 border-emerald-500/40 text-slate-200"
                          : "bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-300"
                      }`}
                      id={`check-item-${item.id}`}
                    >
                      <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                        isChecked 
                          ? "bg-emerald-500 text-slate-950 shadow-sm" 
                          : "border-2 border-slate-700 bg-slate-900 group-hover:border-slate-500"
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold ${isChecked ? "line-through text-slate-400 font-medium" : "text-white"}`}>
                            {idx + 1}. {item.text}
                          </span>
                        </div>
                        {item.detail && (
                          <p className={`text-[11px] leading-relaxed ${isChecked ? "text-slate-500" : "text-slate-400"}`}>
                            {item.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW MODE 3: PREVIEW LIVE DOCUMENT */}
          {activeViewMode === "preview" && (
            <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 space-y-4 shadow-xl animate-fade-in" id="document-preview-panel">
              <div className="flex items-center justify-between pb-3 border-b border-slate-900">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <h4 className="font-display font-black text-sm text-white">
                    Compiled Document Preview
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  {activeResource.variables && activeResource.variables.length > 0 && (
                    <button
                      onClick={() => setActiveViewMode("customize")}
                      className="text-[11px] font-bold text-amber-300 hover:text-amber-200 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      Edit Placeholders
                    </button>
                  )}
                </div>
              </div>

              {/* Text Container */}
              <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 sm:p-5 text-xs text-slate-200 font-sans leading-relaxed space-y-3 max-h-[60vh] sm:max-h-[600px] overflow-y-auto whitespace-pre-wrap break-words select-text scrollbar-thin scrollbar-thumb-slate-800">
                {compiledContent}
              </div>

              {/* Bottom Quick Action Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-900 text-xs">
                <span className="text-[11px] text-slate-400">
                  Ready to send to clients or integrate into your Notion/Google Docs workspace.
                </span>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 sm:flex-initial min-h-[42px] justify-center text-xs bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 font-bold px-3 py-2 rounded-xl cursor-pointer flex items-center gap-1.5"
                  >
                    {copySuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{copySuccess ? "Copied!" : "Copy All"}</span>
                  </button>
                  <button
                    onClick={downloadPDF}
                    className="flex-1 sm:flex-initial min-h-[42px] justify-center text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3.5 py-2 rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
