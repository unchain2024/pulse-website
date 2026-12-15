import type { UseCaseLocale } from "./types";

const needsApproval = { label: "Needs approval", tone: "warn" } as const;

export const en: UseCaseLocale = {
  categories: {
    sales: { name: "Sales & Customer Success", moreTitle: "More ways sales teams use Neuron" },
    product: { name: "Product, R&D & Design", moreTitle: "More ways product teams use Neuron" },
    manufacturing: {
      name: "Manufacturing, Quality & Procurement",
      moreTitle: "More ways manufacturing teams use Neuron",
    },
    leadership: { name: "Leadership & Project Management", moreTitle: "More ways leaders use Neuron" },
  },

  pages: {
    /* ================= Sales & Customer Success ================= */

    "sales-follow-up": {
      title: "Follow up as soon as the meeting ends",
      lead: "Based on what was agreed and who owes what, Neuron suggests the reply email, CRM update and tasks. Nothing runs until you confirm it.",
      chat: {
        question: "What do we owe Aoba after today’s call?",
        source: "From today’s trial review",
        answerTitle: "Three follow-ups are ready for review.",
        answerBody: "Ken Sato asked for the trial proposal by Friday. The deal stage and the kickoff date also need updating.",
        chips: ["Aoba · Today 10:20", "CRM · Aoba"],
        calloutLabel: "Ready when you are",
        callout: "Review the drafts, then approve them in one go.",
      },
      scenario: {
        title: "What has to happen after today’s Aoba trial review?",
        subtitle: "Ken Sato wants a 10-person trial in October. Suzuki has to send the proposal by Friday, and the deal record is already out of date.",
        steps: [
          {
            title: "See what was agreed",
            body: "Neuron pulls the decisions, open questions and owners out of the call, so nobody has to rebuild them from memory.",
            outcome: "Everyone leaves with the same list of next steps.",
            panel: {
              type: "brief",
              title: "Aoba · Trial review",
              sparkle: true,
              meta: "Today 10:20",
              rows: [
                { label: "Agreed", text: "A 10-person trial for North Star, starting in October." },
                { label: "Aoba owes us", text: "Ken Sato confirms the 10 participants by Wednesday." },
                { label: "We owe Aoba", text: "Suzuki sends the trial proposal by Friday." },
                { label: "Still open", text: "Makoto Tanaka has to approve the budget.", tone: "warn" },
              ],
            },
          },
          {
            title: "Review the suggested actions",
            body: "Neuron drafts the email, the CRM update and the tasks. Each one waits for your approval before anything changes.",
            outcome: "Nothing is sent or updated until you confirm it.",
            panel: {
              type: "checklist",
              title: "Suggested actions",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "Send the trial proposal",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Due Friday",
                  tag: { label: "Email", tone: "ok" },
                },
                {
                  text: "Update the deal stage to Proposal",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Salesforce",
                  tag: { label: "CRM", tone: "ok" },
                },
                {
                  text: "Schedule the kickoff with Ken Sato",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Early October",
                  tag: { label: "Review", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "Send the follow-up",
            body: "Edit the draft if you need to, then send it from your own mailbox while the conversation is still fresh.",
            outcome: "Ken Sato gets a clear summary the same afternoon.",
            panel: {
              type: "email",
              title: "Follow-up email",
              badge: needsApproval,
              toLabel: "To",
              to: { name: "Ken Sato", org: "Aoba Inc.", avatar: "ken-sato" },
              subjectLabel: "Subject",
              subject: "Next steps for the North Star trial",
              greeting: "Hi Ken,",
              body: "Thank you for today. As agreed, we will start a 10-person trial in October, and I will send the proposal by Friday. Could you confirm the participants by Wednesday?",
            },
          },
        ],
      },
    },

    "sales-past-wins": {
      title: "Use past wins to shape your next proposal",
      lead: "Ask Neuron what worked in similar deals, where teams got stuck, and which concerns to address in your proposal.",
      chat: {
        question: "What helped us win similar rollout proposals?",
        source: "From 4 past meetings",
        answerTitle: "Three of four deals closed after a pilot.",
        answerBody: "The strongest proposals spelled out what the pilot would measure and who would approve a wider rollout.",
        chips: ["Kitami · Apr 12", "Harumo · Jun 4"],
        calloutLabel: "For your proposal",
        callout: "Define success before expanding the trial.",
      },
      scenario: {
        title: "Should Aoba roll out to all 300 employees at once?",
        subtitle: "Aoba wants to start in October. Your team needs to recommend a rollout plan before Friday’s proposal review.",
        steps: [
          {
            title: "Compare past rollouts",
            body: "Which approach worked for teams of a similar size? Neuron brings together outcomes from earlier meetings and links each one to its source.",
            outcome: "Show how a small pilot earned support for a wider rollout.",
            panel: {
              type: "table",
              title: "Similar rollouts",
              sparkle: true,
              meta: "3 examples",
              columns: ["Company", "What happened", "Source"],
              rows: [
                {
                  name: "Logistics",
                  sub: "280 employees",
                  text: "Sales shared pilot results. All teams joined within three months.",
                  source: "Apr 12",
                },
                {
                  name: "Manufacturing",
                  sub: "350 employees",
                  text: "Finance tested the accounting integration before expanding.",
                  source: "Jun 4",
                },
                {
                  name: "Retail",
                  sub: "300 employees",
                  text: "Staff needed more training after the first store launched.",
                  source: "Sep 3",
                },
              ],
            },
          },
          {
            title: "Check what changed",
            body: "Aoba now wants everyone to start at once. Look back at the original decision before agreeing to a new scope.",
            outcome: "Raise the extra cost and time before sending a revised estimate.",
            panel: {
              type: "timeline",
              title: "Aoba / Rollout scope",
              badge: { label: "Change requested", tone: "warn" },
              items: [
                { date: "Sep 2", title: "Initial request", body: "Aoba asks for a company-wide launch in October." },
                {
                  date: "Sep 9",
                  title: "Pilot agreed",
                  body: "Start with 10 people. A full rollout would add ¥6M and two months.",
                },
                {
                  date: "Sep 16",
                  title: "New request",
                  body: "Ken Sato asks whether all 300 employees can start together.",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "Prepare the follow-up",
            body: "Ask Neuron to draft a reply using the customer’s request and the earlier agreement. Review the wording before you send it.",
            outcome: "Give the next person on the account a clear record of what still needs approval.",
            panel: {
              type: "email",
              title: "Follow-up email",
              badge: needsApproval,
              toLabel: "To",
              to: { name: "Ken Sato", org: "Aoba Inc.", avatar: "ken-sato" },
              subjectLabel: "Subject",
              subject: "October pilot and rollout options",
              greeting: "Hi Ken,",
              body: "We can start with 10 people in October and review the results after two weeks. Starting all 300 employees together would add ¥6M and two months. Would you like both options in Friday’s proposal?",
            },
          },
        ],
      },
    },

    "sales-churn-signals": {
      title: "Spot early signs of churn",
      lead: "Neuron picks up unmet promises and repeated complaints from inquiries and regular meetings, then suggests who should do what.",
      chat: {
        question: "Is anything putting the Kitami account at risk?",
        source: "From 6 meetings and 3 inquiries",
        answerTitle: "Two issues keep coming back.",
        answerBody: "The SSO setup we promised in August is still incomplete, and the same export problem was reported again on Sep 9.",
        chips: ["Kitami · Sep 4", "Support · Sep 9"],
        calloutLabel: "Suggested next step",
        callout: "Arrange a check-in before the renewal talk.",
      },
      scenario: {
        title: "Why is Kitami Manufacturing using Neuron less each month?",
        subtitle: "Kitami’s renewal is in November. Weekly use has dropped, and nobody has looked at the account as a whole.",
        steps: [
          {
            title: "Spot the warning signs",
            body: "Neuron connects what came up in support inquiries, regular meetings and emails, and shows which problems keep repeating.",
            outcome: "See the risk weeks before the renewal conversation.",
            panel: {
              type: "timeline",
              title: "Account health · Kitami",
              sparkle: true,
              badge: { label: "At risk", tone: "warn" },
              items: [
                { date: "Aug 21", title: "Setup promised", body: "We agreed to finish the SSO setup within two weeks." },
                { date: "Sep 4", title: "Setup still incomplete", body: "Kitami’s IT team asked again when SSO will be ready." },
                {
                  date: "Sep 9",
                  title: "Support issue raised again",
                  body: "Exports to their shared drive failed for the third time.",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "Find the promises not kept",
            body: "Check what your team said it would do and whether it happened. Neuron links every commitment to the meeting where it was made.",
            outcome: "Own the gaps before the customer has to point them out.",
            panel: {
              type: "table",
              title: "Open commitments",
              sparkle: true,
              meta: "2 overdue",
              columns: ["Commitment", "Status", "Source"],
              rows: [
                {
                  name: "SSO setup",
                  sub: "Support",
                  text: "Promised for Sep 4. Still waiting on a test account.",
                  source: "Aug 21",
                },
                {
                  name: "Export fix",
                  sub: "Product",
                  text: "Workaround shared. Permanent fix not scheduled.",
                  source: "Sep 9",
                },
                {
                  name: "Usage training",
                  sub: "Suzuki",
                  text: "Offered in July. No date has been set.",
                  source: "Jul 15",
                },
              ],
            },
          },
          {
            title: "Agree who does what",
            body: "Neuron suggests an owner and a date for each next step, so the account team can act before the renewal talk.",
            outcome: "Kitami hears from one person with a clear plan.",
            panel: {
              type: "checklist",
              title: "Suggested actions",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "Set up the SSO test account",
                  owner: { name: "Mori", avatar: "woman-1" },
                  detail: "Support",
                  tag: { label: "Sep 18", tone: "warn" },
                },
                {
                  text: "Schedule the export fix",
                  owner: { name: "Ishii", avatar: "man-2" },
                  detail: "Product",
                  tag: { label: "Sep 20", tone: "warn" },
                },
                {
                  text: "Arrange a check-in with Kitami",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Account owner",
                  tag: { label: "Today", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },

    "sales-cross-team-opportunities": {
      title: "Spot opportunities for other teams",
      lead: "When “we’re thinking about moving offices” comes up in a brokerage meeting, Neuron suggests sharing it with the interior design and web teams. The sales rep checks it before they are notified.",
      chat: {
        question: "Did anything in this week’s meetings matter to other teams?",
        source: "From 12 sales meetings",
        answerTitle: "One client mentioned an office move.",
        answerBody: "Harumo Chemical plans to move its Tokyo office in October. The interior design and web teams may be able to help.",
        chips: ["Harumo · Sep 10", "Brokerage team"],
        calloutLabel: "Before anyone is told",
        callout: "The sales rep confirms what can be shared.",
      },
      scenario: {
        title: "Harumo Chemical is moving offices. Who else should know?",
        subtitle: "During a brokerage meeting, Harumo mentioned a move in October. The interior design and web teams have not heard about it yet.",
        steps: [
          {
            title: "Catch the signal",
            body: "Neuron notices when a client mentions plans that matter to another team, and keeps the exact words and where they were said.",
            outcome: "Opportunities don’t stay buried in one team’s notes.",
            panel: {
              type: "tree",
              title: "Office relocation",
              sparkle: true,
              root: {
                text: "“We’re moving in October.”",
                detail: "Harumo · Brokerage meeting, Sep 10",
                tag: { label: "Sales call", tone: "warn" },
              },
              children: [
                { text: "Share the floor plan", detail: "New office is about 20% larger", tag: { label: "Interiors", tone: "ok" } },
                {
                  text: "Update the address on the website",
                  detail: "Move date: October 14",
                  tag: { label: "Web team", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "Check before sharing",
            body: "The sales rep reviews what Neuron suggests sharing and holds back anything the client said in confidence.",
            outcome: "Other teams only see what the rep approves.",
            panel: {
              type: "checklist",
              title: "Share with other teams",
              badge: needsApproval,
              items: [
                {
                  text: "Move date and new floor size",
                  detail: "To the interior design team",
                  tag: { label: "Share", tone: "ok" },
                },
                {
                  text: "New office address",
                  detail: "To the web team",
                  tag: { label: "Share", tone: "ok" },
                },
                {
                  text: "Budget discussed in the meeting",
                  detail: "Stays with sales",
                  tag: { label: "Don’t share", tone: "neutral" },
                },
              ],
            },
          },
          {
            title: "Hand over with context",
            body: "Each team gets a short note with the client, the timing and who to talk to, so their first call starts from what is already known.",
            outcome: "Harumo gets one coordinated offer instead of three cold calls.",
            panel: {
              type: "email",
              title: "Note to the interior design team",
              badge: needsApproval,
              toLabel: "To",
              to: { name: "Ito", org: "Interior design", avatar: "woman-2" },
              subjectLabel: "Subject",
              subject: "Harumo Chemical office move in October",
              greeting: "Hi Ito,",
              body: "Harumo plans to move its Tokyo office in October and expects about 20% more floor space. Suzuki looks after the account and can introduce you this week.",
            },
          },
        ],
      },
    },

    /* ================= Product, R&D & Design ================= */

    "product-customer-feedback": {
      title: "Find product ideas in customer feedback",
      lead: "Neuron brings together requests that reached sales and support separately, and tells development which problems several customers share.",
      chat: {
        question: "What are customers asking for most this quarter?",
        source: "From 38 meetings and inquiries",
        answerTitle: "Bulk export came up with 8 customers.",
        answerBody: "Sales heard it in renewal talks and support heard it in tickets, but it was never logged as one request.",
        chips: ["Sales · 5 meetings", "Support · 3 tickets"],
        calloutLabel: "For your roadmap review",
        callout: "Bring the eight accounts and what they said.",
      },
      scenario: {
        title: "Which request should make the next product plan?",
        subtitle: "The planning team has one slot left for next quarter. Requests reach sales, support and customer success separately, and each team argues for its own.",
        steps: [
          {
            title: "See requests across teams",
            body: "Neuron groups requests that describe the same problem, even when customers use different words, and counts how many accounts raised them.",
            outcome: "Decide with numbers, not with whoever spoke last.",
            panel: {
              type: "bars",
              title: "Requests across teams",
              sparkle: true,
              meta: "This quarter",
              items: [
                { label: "Bulk export", value: "8 customers", percent: 100, detail: "Sales 5 · Support 3", highlight: true },
                { label: "Saved filters", value: "5 customers", percent: 62, detail: "Support 4 · Customer success 1" },
                { label: "Custom labels", value: "3 customers", percent: 38, detail: "Sales 2 · Customer success 1" },
              ],
            },
          },
          {
            title: "Read what customers said",
            body: "Open the original words behind each request to see the problem customers are trying to solve, not just the feature they named.",
            outcome: "Write the spec around the real need.",
            panel: {
              type: "table",
              title: "Bulk export · Feedback",
              sparkle: true,
              meta: "8 customers",
              columns: ["Customer", "What they said", "Source"],
              rows: [
                {
                  name: "Aoba Inc.",
                  sub: "Sales",
                  text: "“We copy meeting notes into our CRM by hand every Friday.”",
                  source: "Aug 28",
                },
                {
                  name: "Kitami Mfg.",
                  sub: "Support",
                  text: "“Our audit needs last year’s minutes in one file.”",
                  source: "Sep 3",
                },
                {
                  name: "Harumo",
                  sub: "Customer success",
                  text: "“Managers want a monthly digest they can share.”",
                  source: "Sep 12",
                },
              ],
            },
          },
          {
            title: "Brief the development team",
            body: "Neuron drafts a short brief with the shared problem, the accounts affected and links to the evidence. Review it before it goes to development.",
            outcome: "Development starts from evidence, not a wish list.",
            panel: {
              type: "brief",
              title: "Brief · Bulk export",
              sparkle: true,
              badge: needsApproval,
              rows: [
                { label: "Problem", text: "Customers need meeting records outside Neuron for CRM updates, audits and reports." },
                { label: "Accounts", text: "8 customers, including Aoba, Kitami and Harumo." },
                { label: "At stake", text: "Two renewals this quarter mention it." },
                { label: "Next step", text: "Interview three accounts before writing the spec.", tone: "ok" },
              ],
            },
          },
        ],
      },
    },

    "product-next-experiment": {
      title: "Use past experiments to decide what to test next",
      lead: "Neuron shows past prototype results and why options were rejected, then suggests the conditions to check next.",
      chat: {
        question: "What have we already tried for the coating cracks?",
        source: "From 7 R&D reviews",
        answerTitle: "Three conditions were tested. One looks promising.",
        answerBody: "A thicker coat cracked at −10°C and a fast cure yellowed. A slow 60°C cure held up, but only on the old resin.",
        chips: ["Prototype review · Jul 8", "R&D sync · Aug 19"],
        calloutLabel: "Next test to run",
        callout: "Repeat the 60°C cure on the final resin.",
      },
      scenario: {
        title: "What should the coating team test next?",
        subtitle: "Prototype C cracks after cold-weather testing. The team has two weeks of lab time before the design freeze.",
        steps: [
          {
            title: "Review what was tried",
            body: "Neuron collects the results from past prototype reviews and shows each condition with its outcome and source.",
            outcome: "Don’t spend lab time repeating a test that already failed.",
            panel: {
              type: "table",
              title: "Past prototypes",
              sparkle: true,
              meta: "3 conditions",
              columns: ["Condition", "Result", "Source"],
              rows: [
                { name: "Thicker coat", sub: "80 µm", text: "Cracked at −10°C after 20 cycles.", source: "Jun 12" },
                { name: "Fast cure", sub: "90°C, 20 min", text: "Passed the cold test, but the surface yellowed.", source: "Jul 8" },
                { name: "Slow cure", sub: "60°C, 60 min", text: "No cracks. Tested only on the old resin.", source: "Aug 19" },
              ],
            },
          },
          {
            title: "See why options were dropped",
            body: "Each rejected option comes with the reason recorded in the meeting, so you can tell whether that reason still applies.",
            outcome: "Bring an option back when the reason it was dropped no longer holds.",
            panel: {
              type: "timeline",
              title: "Prototype C / Decisions",
              badge: { label: "2 rejected", tone: "neutral" },
              items: [
                { date: "Jun 12", title: "Thicker coat rejected", body: "Cracking got worse in the cold chamber." },
                { date: "Jul 8", title: "Fast cure on hold", body: "Yellowing failed the appearance check." },
                {
                  date: "Aug 19",
                  title: "Slow cure reconsidered",
                  body: "It was too slow for the line, but the new oven removes that limit.",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "Plan the next test",
            body: "Neuron suggests the conditions to check next and who should run them. Adjust the plan before it goes to the lab.",
            outcome: "The team agrees on one test plan in a single meeting.",
            panel: {
              type: "checklist",
              title: "Next test plan",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "Run 50 cold cycles at −20°C",
                  owner: { name: "Kobayashi", avatar: "woman-1" },
                  detail: "Lab 2",
                  tag: { label: "Sep 24", tone: "neutral" },
                },
                {
                  text: "Check line time with the new oven",
                  owner: { name: "Ishii", avatar: "man-2" },
                  detail: "Production",
                  tag: { label: "Sep 26", tone: "neutral" },
                },
                {
                  text: "Repeat the 60°C cure on the final resin",
                  owner: { name: "Yamada", avatar: "man-1" },
                  detail: "Lab 1",
                  tag: { label: "Review", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },

    "product-spec-conflicts": {
      title: "Catch conflicting specs before they cause rework",
      lead: "If a new specification conflicts with a past decision or a promise to a customer, Neuron flags it and shows the evidence.",
      chat: {
        question: "Does the new enclosure design match what we agreed?",
        source: "From 5 design reviews",
        answerTitle: "Water resistance has changed.",
        answerBody: "Kitami was promised IP67 in June. The latest design drops to IP54 to meet the cost target.",
        chips: ["Kitami · Jun 18", "Design review · Sep 5"],
        calloutLabel: "Before the design freeze",
        callout: "Confirm the water rating with Kitami.",
      },
      scenario: {
        title: "Will the new enclosure still meet what Kitami was promised?",
        subtitle: "The design team switched to a cheaper seal to hit the cost target. The design freeze is next Thursday.",
        steps: [
          {
            title: "Compare the spec with past decisions",
            body: "Neuron checks the new specification against earlier decisions and customer commitments, and lists every difference.",
            outcome: "Conflicts show up in review, not after tooling is ordered.",
            panel: {
              type: "table",
              title: "Spec review · Enclosure",
              sparkle: true,
              meta: "1 conflict",
              columns: ["Item", "What changed", "Source"],
              rows: [
                {
                  name: "Water resistance",
                  sub: "Conflict",
                  text: "IP67 agreed with Kitami. The latest design is IP54.",
                  source: "Jun 18",
                },
                { name: "Seal material", sub: "Changed", text: "Silicone replaced by EPDM to cut cost.", source: "Sep 5" },
                { name: "Temperature range", sub: "No change", text: "−20°C to 60°C, as agreed.", source: "Jun 18" },
              ],
            },
          },
          {
            title: "See the evidence",
            body: "Open the meeting where the promise was made, with who said it and why, before deciding what to do.",
            outcome: "Everyone argues from the same record.",
            panel: {
              type: "timeline",
              title: "Kitami / Water resistance",
              badge: { label: "Conflict", tone: "warn" },
              items: [
                { date: "Jun 18", title: "IP67 agreed", body: "Kitami washes its equipment daily, so IP67 is required." },
                { date: "Jul 30", title: "Cost target set", body: "The enclosure must cost 8% less." },
                { date: "Sep 5", title: "Seal changed", body: "The new EPDM seal is rated IP54.", highlight: true },
              ],
            },
          },
          {
            title: "Resolve it before rework",
            body: "Neuron suggests who needs to decide and lists the questions to settle, so the conflict is closed before the freeze.",
            outcome: "No surprise redesign after samples ship.",
            panel: {
              type: "checklist",
              title: "To resolve",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "Ask Kitami whether IP54 is acceptable",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Sales",
                  tag: { label: "Sep 12", tone: "neutral" },
                },
                {
                  text: "Price the IP67 seal option",
                  owner: { name: "Yamada", avatar: "man-1" },
                  detail: "Design",
                  tag: { label: "Sep 13", tone: "neutral" },
                },
                {
                  text: "Decide on the seal at Thursday’s review",
                  owner: { name: "Kondo", avatar: "man-3" },
                  detail: "Product lead",
                  tag: { label: "Review", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },

    "product-cross-team-knowledge": {
      title: "See how another team solved a similar problem",
      lead: "When heat deformation in a part stalls development, Neuron shows the materials another product team has tried and how they performed, then suggests whom to ask and what to test next.",
      chat: {
        question: "Has anyone here solved heat deformation in a plastic part?",
        source: "From another product team’s meetings",
        answerTitle: "Team B fixed a similar warp last year.",
        answerBody: "They tried three resins for a motor cover. Glass-filled PBT held its shape at 80°C.",
        chips: ["Team B · Mar 14", "Materials review · Apr 2"],
        calloutLabel: "Who to ask",
        callout: "Kawashima ran the tests for Team B.",
      },
      scenario: {
        title: "Why does the new bracket warp at 80°C?",
        subtitle: "The bracket deforms in heat testing, and the team has run out of ideas. Another product team faced the same problem last year.",
        steps: [
          {
            title: "Find similar problems",
            body: "Neuron searches meetings across product teams for the same symptom, even when they described it in different words.",
            outcome: "Learn from a team you might never have asked.",
            panel: {
              type: "timeline",
              title: "Heat distortion / Team B",
              sparkle: true,
              items: [
                { date: "Mar 14", title: "Resin A tested", body: "The motor cover warped by 1.2 mm at 80°C." },
                { date: "Mar 28", title: "Resin B tested", body: "It kept its shape but cracked in the cold." },
                { date: "Apr 2", title: "Glass-filled PBT chosen", body: "Held its shape at 80°C and passed the drop test." },
              ],
            },
          },
          {
            title: "Compare the materials",
            body: "See which materials were tried, how each one performed and why the team chose the final one.",
            outcome: "Start from the best result instead of from scratch.",
            panel: {
              type: "table",
              title: "Materials tried",
              sparkle: true,
              meta: "3 materials",
              columns: ["Material", "Result", "Source"],
              rows: [
                { name: "Resin A", sub: "Team B", text: "Warped by 1.2 mm at 80°C.", source: "Mar 14" },
                { name: "Resin B", sub: "Team B", text: "Held its shape, but cracked at −10°C.", source: "Mar 28" },
                { name: "Glass-filled PBT", sub: "Team B", text: "Held its shape at 80°C. Cost up 6%.", source: "Apr 2" },
              ],
            },
          },
          {
            title: "Ask the right person",
            body: "Neuron suggests who to ask and drafts a short message with your test conditions, so the conversation starts with the details.",
            outcome: "Get an answer in days instead of weeks.",
            panel: {
              type: "email",
              title: "Message to Kawashima",
              badge: needsApproval,
              toLabel: "To",
              to: { name: "Kawashima", org: "Team B", avatar: "man-4" },
              subjectLabel: "Subject",
              subject: "Bracket warping at 80°C",
              greeting: "Hi Kawashima,",
              body: "Our new bracket warps at 80°C, much like your motor cover did. Could we talk for 20 minutes this week about your PBT tests? We would like to repeat them on our part.",
            },
          },
        ],
      },
    },

    /* ================= Manufacturing, Quality & Procurement ================= */

    "manufacturing-defect-triage": {
      title: "Know what to check first when a defect appears",
      lead: "From similar past symptoms, Neuron shows which fixes worked and which didn’t, and suggests the order of checks.",
      chat: {
        question: "Have we seen short shots like lot 2412-B before?",
        source: "From 5 quality reviews",
        answerTitle: "Three similar cases since spring.",
        answerBody: "Twice the cause was mold temperature on Line 2, and once a damp resin batch. Recalibrating the sensors never helped.",
        chips: ["QA review · Aug 21", "Supplier call · Sep 30"],
        calloutLabel: "Check first",
        callout: "Mold temperature on Line 2.",
      },
      scenario: {
        title: "Where should the team start on lot 2412-B?",
        subtitle: "Short shots appeared on Line 2 this morning. The shift lead needs a plan before the 3 p.m. quality review.",
        steps: [
          {
            title: "Look at similar cases",
            body: "Neuron finds past defects with the same symptom and shows what caused them, with a link to each review.",
            outcome: "Start from experience, not guesswork.",
            panel: {
              type: "table",
              title: "Similar defects",
              sparkle: true,
              meta: "3 cases",
              columns: ["Case", "Cause found", "Source"],
              rows: [
                { name: "Lot 2306-A", sub: "Line 2", text: "Mold temperature 8°C below the setting.", source: "Apr 11" },
                { name: "Lot 2309-C", sub: "Line 2", text: "Same cause. Fixed after a heater repair.", source: "Aug 21" },
                { name: "Lot 2310-B", sub: "Line 3", text: "Resin absorbed moisture in storage.", source: "Sep 30" },
              ],
            },
          },
          {
            title: "Know what worked and what didn’t",
            body: "See which fixes solved the problem before and which only cost time, so the team skips the dead ends.",
            outcome: "Skip the checks that never found the cause.",
            panel: {
              type: "checklist",
              title: "Past fixes",
              sparkle: true,
              items: [
                { text: "Repair the mold heater", detail: "Solved 2 of 3 cases", tag: { label: "Worked", tone: "ok" } },
                { text: "Dry the resin for 4 hours", detail: "Solved 1 case", tag: { label: "Worked", tone: "ok" } },
                {
                  text: "Recalibrate the Line 2 sensors",
                  detail: "No effect in 2 cases",
                  tag: { label: "Didn’t help", tone: "warn" },
                },
              ],
            },
          },
          {
            title: "Follow the order of checks",
            body: "Neuron suggests the order of checks and drafts a brief for the review. The team confirms it before work starts.",
            outcome: "The 3 p.m. review starts with a plan.",
            panel: {
              type: "brief",
              title: "Brief · Lot 2412-B defect review",
              meta: "Today 15:00",
              rows: [
                { label: "Check first", text: "Mold temperature on Line 2", tone: "ok" },
                { label: "Then", text: "Moisture in the current resin batch" },
                { label: "Skip for now", text: "Sensor calibration (no effect before)" },
                { label: "Owner", text: "Line 2 shift lead" },
              ],
            },
          },
        ],
      },
    },

    "manufacturing-change-impact": {
      title: "See what a supplier change could affect",
      lead: "When a material or supplier changes, Neuron lists the products and inspection items likely to be affected, and the customers to notify.",
      chat: {
        question: "What does switching to Resin B affect?",
        source: "From specs, contracts and 9 meetings",
        answerTitle: "Two product lines and two customers.",
        answerBody: "Resin A is written into the QS-14 spec for the HX housings, and Kitami and Harumo approved it in writing.",
        chips: ["Supplier review · Dec 3", "QS-14 spec"],
        calloutLabel: "Before you switch",
        callout: "Tell Kitami and Harumo, and plan a test lot.",
      },
      scenario: {
        title: "What changes if we switch from Resin A to Resin B?",
        subtitle: "Procurement found a cheaper resin supplier for January. Quality and sales need to know what the switch affects before anyone signs.",
        steps: [
          {
            title: "See what the change touches",
            body: "Neuron follows the links from the material to the products, specs and projects that use it.",
            outcome: "Nothing affected is discovered after the switch.",
            panel: {
              type: "tree",
              title: "Supplier change",
              sparkle: true,
              root: {
                text: "Resin A → Resin B",
                detail: "From January",
                tag: { label: "Under review", tone: "warn" },
              },
              children: [
                { text: "HX-200 and HX-300 housings", detail: "2 product lines", tag: { label: "Products", tone: "ok" } },
                { text: "QS-14 resin spec", detail: "Names Resin A", tag: { label: "Spec", tone: "ok" } },
                {
                  text: "Line 2 trial",
                  detail: "Needs a test lot",
                  tag: { label: "Project", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "List the inspection items",
            body: "Neuron shows which tests depend on the material and why each one matters, based on specs and past quality reviews.",
            outcome: "Quality plans the test lot before the first delivery.",
            panel: {
              type: "table",
              title: "Inspection items",
              sparkle: true,
              meta: "3 to repeat",
              columns: ["Item", "Why it matters", "Source"],
              rows: [
                {
                  name: "Tensile strength",
                  sub: "HX-200",
                  text: "Kitami’s drawing requires 45 MPa or more.",
                  source: "Jun 18",
                },
                { name: "Color match", sub: "HX-300", text: "Harumo rejected a lot for color last year.", source: "Mar 2" },
                { name: "Heat resistance", sub: "All", text: "QS-14 requires 500 hours at 120°C.", source: "Dec 3" },
              ],
            },
          },
          {
            title: "Notify the right customers",
            body: "Neuron finds customers whose contracts or approvals mention the material and suggests who should contact them.",
            outcome: "Customers hear about the change from you, not from a failed inspection.",
            panel: {
              type: "checklist",
              title: "Customers to notify",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "Kitami Manufacturing",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Approved Resin A in writing",
                  tag: { label: "Notify", tone: "ok" },
                },
                {
                  text: "Harumo Chemical",
                  owner: { name: "Mori", avatar: "woman-1" },
                  detail: "Needs 90 days’ notice",
                  tag: { label: "Notify", tone: "ok" },
                },
                {
                  text: "Aoba Inc.",
                  detail: "Doesn’t use the HX housings",
                  tag: { label: "No action", tone: "neutral" },
                },
              ],
            },
          },
        ],
      },
    },

    "manufacturing-veteran-knowledge": {
      title: "Pass on know-how from experienced operators",
      lead: "Neuron keeps shop-floor advice such as “if you hear this noise, check the bearing first” and brings it up in similar situations.",
      chat: {
        question: "Press 4 is rattling. What should I check?",
        source: "From 6 shift handovers",
        answerTitle: "Check the main bearing first.",
        answerBody: "Hayashi said in three handovers that this rattle usually means the bearing needs grease, not a new motor.",
        chips: ["Line 2 handover · Aug 21", "Maintenance · Sep 2"],
        calloutLabel: "From experience",
        callout: "Grease the bearing before calling maintenance.",
      },
      scenario: {
        title: "A new operator hears a rattle on Press 4. What now?",
        subtitle: "Hayashi, who knew Press 4 best, retired in the spring. The night shift has a new operator and no one to ask.",
        steps: [
          {
            title: "Keep advice from the floor",
            body: "Neuron keeps the practical tips that come up in handovers and maintenance reviews, with who said them and when.",
            outcome: "Know-how stays when people move on.",
            panel: {
              type: "timeline",
              title: "Line 2 · Shift handover",
              sparkle: true,
              items: [
                { date: "Mar 3", title: "Rattle at startup", body: "“If it rattles, check the bearing first.” Hayashi" },
                { date: "Jun 9", title: "Pressure drop", body: "“Clean the filter before you touch the valve.” Hayashi" },
                { date: "Aug 21", title: "Rattle again", body: "Greasing the bearing fixed it in ten minutes." },
              ],
            },
          },
          {
            title: "Get it when you need it",
            body: "When a similar problem comes up, Neuron shows the advice that applies, in plain words, right where the operator asks.",
            outcome: "The new operator fixes it without waiting for the day shift.",
            panel: {
              type: "checklist",
              title: "Press 4 · Rattle",
              sparkle: true,
              meta: "Suggested checks",
              items: [
                {
                  text: "Check the main bearing for grease",
                  detail: "Fixed it 3 of 4 times",
                  tag: { label: "Check first", tone: "solid" },
                  primary: true,
                },
                { text: "Look for loose guard bolts", detail: "Fixed it once", tag: { label: "Then", tone: "ok" } },
                { text: "Call maintenance", detail: "If neither check helps", tag: { label: "Last", tone: "neutral" } },
              ],
            },
          },
          {
            title: "Share what worked",
            body: "Record the result in the handover. Neuron adds it to what the team knows, so the next shift has it too.",
            outcome: "Each fix makes the advice more reliable.",
            panel: {
              type: "brief",
              title: "Handover note",
              badge: { label: "Shared with Line 2", tone: "ok" },
              rows: [
                { label: "Issue", text: "Rattle on Press 4 at 02:10" },
                { label: "What fixed it", text: "Greased the main bearing, as Hayashi advised", tone: "ok" },
                { label: "Time lost", text: "12 minutes" },
                { label: "Shared with", text: "Day shift and Line 2 maintenance" },
              ],
            },
          },
        ],
      },
    },

    "manufacturing-quality-to-customer": {
      title: "Identify which customers to contact about a defect",
      lead: "When quality assurance finds a defect, Neuron alerts the related sales and customer success staff and suggests which customers to contact and what to tell them.",
      chat: {
        question: "Which customers received parts from batch 2412-B?",
        source: "From shipping records and 4 meetings",
        answerTitle: "Two customers, three shipments.",
        answerBody: "Kitami received two shipments in early December. Harumo received one and has a line audit next week.",
        chips: ["QA review · Dec 9", "Shipping · Dec 5"],
        calloutLabel: "Contact first",
        callout: "Harumo, before its line audit.",
      },
      scenario: {
        title: "Batch 2412-B failed inspection. Who needs to hear from us?",
        subtitle: "Quality assurance found cracked clips in batch 2412-B. Some parts have already shipped, and customers should hear it from their account team first.",
        steps: [
          {
            title: "Find the affected shipments",
            body: "Neuron connects the batch to shipments and to each customer, so quality and sales work from the same list.",
            outcome: "Know the scope within minutes of the finding.",
            panel: {
              type: "table",
              title: "Batch 2412-B · Shipments",
              sparkle: true,
              meta: "3 shipments",
              columns: ["Customer", "Status", "Source"],
              rows: [
                {
                  name: "Kitami Mfg.",
                  sub: "2 shipments",
                  text: "Delivered Dec 2 and Dec 5. In stock, not yet used.",
                  source: "Dec 5",
                },
                { name: "Harumo", sub: "1 shipment", text: "Delivered Dec 4. Line audit on Dec 16.", source: "Dec 4" },
                { name: "Aoba Inc.", sub: "Not affected", text: "Next delivery comes from another batch.", source: "Dec 9" },
              ],
            },
          },
          {
            title: "Alert the account team",
            body: "Neuron tells the sales and customer success staff for each customer what happened and what is already known.",
            outcome: "No customer hears about it from someone else first.",
            panel: {
              type: "checklist",
              title: "Batch 2412-B · Follow-up",
              sparkle: true,
              items: [
                {
                  text: "Check affected shipments",
                  owner: { name: "Ishii", avatar: "man-2" },
                  detail: "Quality assurance",
                  tag: { label: "Done", tone: "ok" },
                },
                {
                  text: "Notify account owners",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Kitami and Harumo",
                  tag: { label: "Sent", tone: "ok" },
                },
                {
                  text: "Draft a customer update",
                  owner: { name: "Mori", avatar: "woman-1" },
                  detail: "Customer success",
                  tag: { label: "Review", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "Tell customers what happened",
            body: "Neuron drafts an update with the facts, the impact and what you will do next. The account owner reviews it before it goes out.",
            outcome: "Customers get facts and a plan, not just an apology.",
            panel: {
              type: "email",
              title: "Customer update",
              badge: needsApproval,
              toLabel: "To",
              to: { name: "Nakamura", org: "Harumo Chemical", avatar: "man-1" },
              subjectLabel: "Subject",
              subject: "Batch 2412-B: what we found and next steps",
              greeting: "Dear Mr. Nakamura,",
              body: "We found cracked clips in batch 2412-B, which includes the shipment you received on Dec 4. We will replace it before your line audit on Dec 16 and send the inspection report by Friday.",
            },
          },
        ],
      },
    },

    /* ================= Leadership & Project Management ================= */

    "leadership-stalled-projects": {
      title: "See what’s blocked and who needs to decide",
      lead: "Neuron picks up pending approval conditions and open issues from each department’s conversations, and shows whose decision is needed.",
      chat: {
        question: "Why hasn’t the Harumo PoC started?",
        source: "From 8 meetings across 3 teams",
        answerTitle: "Two decisions are still pending.",
        answerBody: "The PoC scope is waiting for Kawashima’s review, and finance will not approve the budget until it sees a revised estimate.",
        chips: ["PoC planning · Dec 11", "Finance sync · Dec 12"],
        calloutLabel: "Decision needed",
        callout: "Okada approves the budget by Dec 22.",
      },
      scenario: {
        title: "Why has the Harumo PoC been stuck for three weeks?",
        subtitle: "Sales, engineering and finance each think another team is holding it up. The PoC was supposed to start on December 1.",
        steps: [
          {
            title: "See what’s waiting",
            body: "Neuron pulls approval conditions and open issues from each team’s meetings into one timeline.",
            outcome: "See the real blocker, not just a missed date.",
            panel: {
              type: "timeline",
              title: "Harumo / PoC planning",
              badge: { label: "2 actions blocked", tone: "warn" },
              items: [
                { date: "Nov 20", title: "PoC agreed", body: "Harumo agreed to a four-week PoC starting Dec 1." },
                { date: "Dec 4", title: "Scope questioned", body: "Engineering asked whether line data integration is included." },
                {
                  date: "Dec 11",
                  title: "Budget on hold",
                  body: "Finance needs a revised estimate before approving.",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "Know whose decision is needed",
            body: "For each open item, Neuron shows who has to decide, what they are waiting for and since when.",
            outcome: "Chase the right person with the right question.",
            panel: {
              type: "checklist",
              title: "Blocked actions",
              sparkle: true,
              items: [
                {
                  text: "Confirm PoC scope",
                  owner: { name: "Kawashima", avatar: "man-4" },
                  detail: "Due Dec 20",
                  tag: needsApproval,
                },
                {
                  text: "Approve PoC budget",
                  owner: { name: "Okada", avatar: "man-3" },
                  detail: "Due Dec 22",
                  tag: needsApproval,
                },
                {
                  text: "Send the revised estimate to finance",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Unblocks the budget",
                  tag: { label: "Review", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "Unblock it",
            body: "Neuron drafts a short request with the context the decision-maker needs. You review it before it is sent.",
            outcome: "The PoC gets a start date again.",
            panel: {
              type: "email",
              title: "Request to finance",
              badge: needsApproval,
              toLabel: "To",
              to: { name: "Okada", org: "Finance", avatar: "man-3" },
              subjectLabel: "Subject",
              subject: "Harumo PoC budget: revised estimate",
              greeting: "Hi Okada,",
              body: "Here is the revised PoC estimate. It leaves out the line data integration, as engineering proposed. Could you approve it by Dec 22 so the PoC can start in early January?",
            },
          },
        ],
      },
    },

    "leadership-win-loss": {
      title: "Learn why deals were won or lost",
      lead: "Neuron organizes the reasons for wins and losses across departments and shows what to revisit in pricing, product or sales approach.",
      chat: {
        question: "Why did we lose deals this quarter?",
        source: "From 42 deal meetings",
        answerTitle: "Budget came up in 7 of 11 losses.",
        answerBody: "Most lost deals stalled after the first estimate. Deals with a phased rollout plan closed more often.",
        chips: ["Deal review · Sep 30", "Sales sync · Oct 7"],
        calloutLabel: "Worth revisiting",
        callout: "Offer a smaller plan to start with.",
      },
      scenario: {
        title: "Why did we lose 11 deals this quarter?",
        subtitle: "The win rate dropped from 38% to 29%. Sales blames pricing, product blames sales, and nobody has the full picture.",
        steps: [
          {
            title: "Count the reasons",
            body: "Neuron groups the reasons given in deal meetings across sales, product and customer success, and counts them.",
            outcome: "Talk about patterns, not single stories.",
            panel: {
              type: "bars",
              title: "Deal review · This quarter",
              sparkle: true,
              meta: "11 lost deals",
              items: [
                { label: "Budget concerns", value: "7 deals", percent: 100, highlight: true },
                { label: "Rollout timing", value: "5 deals", percent: 71 },
                { label: "Support coverage", value: "3 deals", percent: 43 },
              ],
            },
          },
          {
            title: "Compare wins and losses",
            body: "See what won deals had in common and where lost ones went wrong, with links to the conversations behind each pattern.",
            outcome: "Back every change with real conversations.",
            panel: {
              type: "table",
              title: "Won vs. lost",
              sparkle: true,
              meta: "This quarter",
              columns: ["Pattern", "What we saw", "Source"],
              rows: [
                {
                  name: "Phased rollout",
                  sub: "Won 5 of 6",
                  text: "Customers could start small and expand after results.",
                  source: "Sep 12",
                },
                {
                  name: "Full rollout quote",
                  sub: "Lost 7 of 9",
                  text: "Deals stalled after the first estimate.",
                  source: "Sep 30",
                },
                {
                  name: "Onsite training",
                  sub: "Won 3 of 4",
                  text: "Named as a reason to choose us.",
                  source: "Oct 7",
                },
              ],
            },
          },
          {
            title: "Decide what to revisit",
            body: "Neuron summarizes what to change in pricing, product or sales approach, for leadership to discuss and decide.",
            outcome: "Each quarter’s wins and losses become company knowledge.",
            panel: {
              type: "brief",
              title: "Brief · What to revisit",
              sparkle: true,
              badge: { label: "For leadership review", tone: "neutral" },
              rows: [
                { label: "Pricing", text: "Add a starter plan for up to 20 users." },
                { label: "Product", text: "Shorten setup for teams under 50." },
                { label: "Sales approach", text: "Lead with a phased rollout plan." },
                { label: "Owners", text: "Sales and product leads, by Oct 31.", tone: "ok" },
              ],
            },
          },
        ],
      },
    },

    "leadership-decision-meetings": {
      title: "See what needs a decision before the next meeting",
      lead: "Neuron lines up the last decision and its reasons, what has changed and what is still open, then suggests what to decide this time.",
      chat: {
        question: "What do we need to decide in tomorrow’s rollout meeting?",
        source: "From 3 earlier meetings",
        answerTitle: "Whether to expand Aoba from 10 to 50 users.",
        answerBody: "The pilot went well, and Ken Sato now asks for 50 users. The extra budget still needs Makoto Tanaka’s approval.",
        chips: ["Rollout planning · Oct 2", "Aoba · Oct 9"],
        calloutLabel: "Decide this time",
        callout: "A launch date for 50 users.",
      },
      scenario: {
        title: "What does the Aoba rollout meeting need to decide?",
        subtitle: "The meeting is tomorrow at 10:00. Last time it ended without a decision because the pilot results were not ready.",
        steps: [
          {
            title: "Start from the last decision",
            body: "Neuron shows the last decision and the reasons behind it, then what has happened since.",
            outcome: "Nobody spends the first 20 minutes catching up.",
            panel: {
              type: "timeline",
              title: "Aoba / Rollout decisions",
              items: [
                { date: "Sep 9", title: "Pilot approved", body: "Start with 10 users and review after two weeks." },
                { date: "Sep 30", title: "Pilot completed", body: "9 of 10 users used Neuron every week." },
                {
                  date: "Oct 9",
                  title: "New request",
                  body: "Ken Sato asks to expand to 50 users in November.",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "See what is still open",
            body: "See what is unresolved and who is waiting on whom, so the meeting focuses on what it can settle.",
            outcome: "Know which questions the meeting can actually close.",
            panel: {
              type: "table",
              title: "Open issues",
              sparkle: true,
              meta: "3 items",
              columns: ["Issue", "Status", "Source"],
              rows: [
                { name: "Budget", sub: "Aoba", text: "Makoto Tanaka has not approved the extra cost yet.", source: "Oct 9" },
                { name: "Training", sub: "Our team", text: "Two sessions needed for 40 new users.", source: "Oct 2" },
                { name: "Launch date", sub: "Both", text: "November 1 proposed, not confirmed.", source: "Oct 9" },
              ],
            },
          },
          {
            title: "Agree what to decide",
            body: "Neuron suggests what this meeting should decide and drafts the agenda. The meeting owner adjusts it before it is shared.",
            outcome: "The meeting ends with a decision and an owner.",
            panel: {
              type: "brief",
              title: "Brief · Rollout planning",
              sparkle: true,
              badge: { label: "Decide today", tone: "warn" },
              rows: [
                { label: "Decide", text: "Launch for 50 users on November 1", tone: "ok" },
                { label: "Depends on", text: "Makoto Tanaka’s budget approval" },
                { label: "If not today", text: "The launch moves to December" },
                { label: "Owner", text: "Suzuki" },
              ],
            },
          },
        ],
      },
    },

    "leadership-cross-department": {
      title: "Spot risks that span departments",
      lead: "When the same customer or issue comes up in several departments, Neuron flags it and suggests which teams should work together.",
      chat: {
        question: "Is anything affecting more than one team this week?",
        source: "From meetings in 4 departments",
        answerTitle: "Kitami’s launch is at risk.",
        answerBody: "Procurement reported a parts delay and support is handling new issues from Kitami, while sales still promises an October 20 launch.",
        chips: ["Procurement · Oct 3", "Support · Oct 6"],
        calloutLabel: "Bring together",
        callout: "Sales, procurement and support this week.",
      },
      scenario: {
        title: "Is the Kitami launch in trouble?",
        subtitle: "Each team sees a small problem. Nobody has connected them, and Kitami expects to launch on October 20.",
        steps: [
          {
            title: "Connect the dots",
            body: "Neuron notices when the same customer or issue shows up in several departments’ meetings and connects them.",
            outcome: "See the risk while there is still time to act.",
            panel: {
              type: "tree",
              title: "Launch review",
              sparkle: true,
              root: {
                text: "Launch date at risk",
                detail: "Kitami · October 20",
                tag: { label: "Risk", tone: "warn" },
              },
              children: [
                { text: "Delivery delayed", detail: "Connectors two weeks late", tag: { label: "Procurement", tone: "ok" } },
                { text: "Two setup issues open", detail: "Raised by Kitami’s IT team", tag: { label: "Support", tone: "ok" } },
                {
                  text: "Brief the customer",
                  detail: "Before the launch call",
                  tag: { label: "Sales", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "See each team’s piece",
            body: "See what each department knows side by side, with links to the original conversations.",
            outcome: "Everyone works from the same facts.",
            panel: {
              type: "table",
              title: "Where it came up",
              sparkle: true,
              meta: "3 departments",
              columns: ["Department", "What was said", "Source"],
              rows: [
                { name: "Procurement", sub: "Supplier call", text: "Connector delivery slips by two weeks.", source: "Oct 3" },
                { name: "Support", sub: "Kitami inquiries", text: "Two setup issues are still open.", source: "Oct 6" },
                { name: "Sales", sub: "Weekly sync", text: "Launch date confirmed as October 20.", source: "Oct 7" },
              ],
            },
          },
          {
            title: "Bring the right teams together",
            body: "Neuron suggests which teams should work together and what each should bring. Leaders confirm before anyone is pulled in.",
            outcome: "Kitami hears one plan, not three different stories.",
            panel: {
              type: "checklist",
              title: "Suggested next steps",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "Hold a 30-minute launch review",
                  owner: { name: "Kondo", avatar: "man-3" },
                  detail: "Sales, procurement, support",
                  tag: { label: "Oct 8", tone: "neutral" },
                },
                {
                  text: "Confirm a new delivery date",
                  owner: { name: "Ishii", avatar: "man-2" },
                  detail: "Procurement",
                  tag: { label: "Oct 9", tone: "neutral" },
                },
                {
                  text: "Brief Kitami on the new timeline",
                  owner: { name: "Suzuki", avatar: "suzuki" },
                  detail: "Account owner",
                  tag: { label: "Review", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },
  },
};
