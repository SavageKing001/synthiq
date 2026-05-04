import { Query, PricingTier } from "@/types";

export const MOCK_QUERY: Query = {
  id: "q_01hx9z2m3k4n5p6q7r8s9t0u",
  prompt: "What are the best strategies for reducing customer churn?",
  createdAt: "2024-05-01T10:32:00Z",
  responses: [
    {
      model: "chatgpt",
      modelLabel: "ChatGPT",
      confidence: 87,
      processingTime: 2.1,
      response: `Here are the most effective strategies for reducing customer churn:

**1. Proactive Customer Success**
- Assign dedicated customer success managers to high-value accounts
- Set up automated health scores to identify at-risk customers early
- Schedule regular check-ins at 30, 60, and 90-day intervals post-onboarding

**2. Improve Onboarding Experience**
- Create personalized onboarding flows based on use case
- Define and track "time to first value" as a key metric
- Offer in-app guides, tooltips, and contextual help

**3. Gather and Act on Feedback**
- Deploy NPS surveys at critical touchpoints
- Conduct exit interviews for every churned customer
- Build a closed-loop process to route feedback to product teams

**4. Loyalty & Engagement Programs**
- Reward long-term customers with exclusive features or pricing
- Build community forums and user groups
- Recognize and highlight power users publicly

**5. Predictive Churn Modeling**
- Use ML models trained on historical churn signals
- Monitor login frequency, feature adoption, and support ticket volume
- Trigger automated interventions when risk scores cross thresholds

**6. Pricing & Contract Optimization**
- Offer annual plans with meaningful discounts (15–20%)
- Provide usage-based pricing flexibility for seasonal customers
- Avoid surprise billing with transparent usage dashboards`,
    },
    {
      model: "claude",
      modelLabel: "Claude",
      confidence: 91,
      processingTime: 1.8,
      response: `Customer churn is fundamentally a symptom of unmet expectations — and the most durable retention strategies address the root causes rather than just the surface signals.

**The Core Problem**
Most companies treat churn reactively: they notice a customer is leaving and scramble to save them. But by that point, the customer has already emotionally disengaged. The window for meaningful intervention closed weeks or months earlier.

**Strategic Framework**

*Expectation Alignment (Pre-Sale)*
Churn often originates in the sales process. Overselling capabilities or underselling complexity creates misaligned expectations that surface at renewal. Training sales teams to qualify honestly — and occasionally walk away from bad-fit deals — reduces churn more reliably than any post-sale tactic.

*Value Realization (Onboarding)*
The first 90 days determine whether a customer becomes a long-term advocate or a quiet churner. Define your "aha moment" — the point at which the customer first experiences your core value — and engineer every onboarding touchpoint to accelerate arrival at that moment.

*Relationship Depth (Ongoing)*
Single-threaded relationships (one contact at the customer) are fragile. Multi-threading — building relationships across multiple stakeholders at different seniority levels — makes churn far less likely even when a champion leaves.

*Economic Alignment*
Customers churn when the perceived ROI no longer justifies the cost. Proactively building and sharing ROI reports keeps customers anchored to the value they're receiving rather than the price they're paying.

**The Underrated Signal**
Support ticket patterns are among the most predictive leading indicators of churn. A customer who files 4+ tickets in a single month without resolution is 3x more likely to churn within the quarter. Instrument this.`,
    },
    {
      model: "gemini",
      modelLabel: "Gemini",
      confidence: 84,
      processingTime: 2.4,
      response: `Reducing customer churn requires a data-informed approach across the entire customer lifecycle. Here's what the research shows:

**Industry Benchmarks**
- Average SaaS churn rate: 5–7% annually (best-in-class: <2%)
- Cost to acquire a new customer: 5–7x the cost to retain an existing one
- A 5% improvement in retention increases profits by 25–95% (Bain & Company)

**Data-Driven Strategies**

*Behavioral Cohort Analysis*
Segment customers by onboarding cohort and usage behavior. Companies that invest in cohort analysis reduce churn by an average of 18% within two quarters by identifying which behaviors correlate with long-term retention.

*Feature Adoption Mapping*
Research shows that customers who adopt 3+ core features have a 60% lower churn rate than single-feature users. Build guided adoption journeys that systematically expose customers to high-value functionality.

*Churn Prediction Models*
Key signals to incorporate:
- Login frequency decline (>40% drop month-over-month = high risk)
- Support escalation rate
- Invoice payment delays
- Decreased seat utilization

*Segmented Intervention Playbooks*
- **High-value, high-risk**: Human outreach within 24 hours
- **Mid-value, high-risk**: Automated email sequence + CS follow-up
- **Low-value, high-risk**: Self-serve resources + win-back offer

*The Win-Back Channel*
42% of churned customers can be re-acquired within 12 months with the right outreach. Build a systematic win-back program — many companies leave significant revenue on the table by ignoring this channel.`,
    },
  ],
  synthesis: {
    overallConfidence: 89,
    answer: `Reducing customer churn requires addressing root causes at every stage of the customer lifecycle — from pre-sale expectation setting through long-term relationship depth.

**Foundational Principles**
The most durable insight from all three analyses is that churn is a lagging indicator. By the time a customer signals intent to leave, the real failure happened weeks or months prior. Effective retention is therefore predictive and proactive, not reactive.

**Highest-Impact Actions (Priority Order)**

1. **Fix onboarding first.** Define your "time to first value" metric and engineer every touchpoint to accelerate it. Customers who reach their aha moment within 14 days have significantly higher 12-month retention rates. Personalize onboarding flows by use case and company size.

2. **Deploy predictive churn scoring.** Combine behavioral signals — login frequency decline, feature adoption rates, support ticket volume, and seat utilization — into a unified health score. Trigger tiered interventions automatically: human outreach for high-value accounts, automated sequences for mid-tier.

3. **Multi-thread your relationships.** Single-threaded accounts (one stakeholder contact) are fragile. Systematically build relationships at multiple seniority levels within customer organizations.

4. **Proactively demonstrate ROI.** Customers churn when the value they perceive no longer justifies the price. Quarterly business reviews with concrete ROI data reanchor customers to the value they're receiving.

5. **Close the feedback loop.** Run exit interviews for every churned customer. Route patterns to the product team with a defined SLA for response. This turns churn into a product intelligence flywheel.

**Key Metric to Track**
Net Revenue Retention (NRR) is the north star. Best-in-class SaaS companies maintain NRR above 120%, meaning expansion revenue from existing customers more than offsets any churn.`,
    sources: [
      {
        model: "chatgpt",
        modelLabel: "ChatGPT",
        contribution:
          "Tactical playbook structure, loyalty programs, and NPS feedback loops",
      },
      {
        model: "claude",
        modelLabel: "Claude",
        contribution:
          "Root-cause framing, expectation alignment, and relationship depth strategies",
      },
      {
        model: "gemini",
        modelLabel: "Gemini",
        contribution:
          "Industry benchmarks, cohort analysis methodology, and win-back channel data",
      },
    ],
    reasoning: `All three models agreed on the core importance of proactive intervention and onboarding quality. The synthesis prioritizes Claude's root-cause framing as the organizing principle, incorporates ChatGPT's tactical specificity for the action list, and grounds recommendations in Gemini's quantitative benchmarks. The primary divergence — ChatGPT's emphasis on loyalty programs vs. Claude's skepticism of tactical retention patches — was resolved by positioning loyalty programs as secondary to structural fixes.`,
  },
  divergencePoints: [
    {
      topic: "Role of loyalty and reward programs",
      models: ["chatgpt", "claude"],
      chatgptStance:
        "Loyalty programs and community rewards are an important retention lever and should be part of the strategy.",
      claudeStance:
        "Loyalty programs address symptoms, not root causes. Customers who are receiving genuine value don't need rewards to stay.",
      geminiStance:
        "Loyalty programs have moderate effectiveness; data shows they work better for consumer products than B2B SaaS.",
      resolution:
        "Loyalty programs included as a secondary tactic after structural fixes (onboarding, value realization, relationship depth) are in place.",
    },
    {
      topic: "Importance of win-back programs",
      models: ["gemini", "claude"],
      chatgptStance:
        "Not explicitly addressed in the primary response.",
      claudeStance:
        "Win-back should be lower priority; better to invest in prevention than recovery.",
      geminiStance:
        "42% of churned customers can be re-acquired within 12 months — win-back is an underutilized revenue channel.",
      resolution:
        "Win-back acknowledged as valuable but deprioritized relative to upstream retention investments.",
    },
    {
      topic: "Quantitative vs. qualitative approach",
      models: ["chatgpt", "claude", "gemini"],
      chatgptStance:
        "Provides structured tactical frameworks with specific action items.",
      claudeStance:
        "Emphasizes strategic principles and qualitative relationship factors over metric-driven approaches.",
      geminiStance:
        "Heavily data-driven with specific benchmarks, percentages, and quantitative thresholds.",
      resolution:
        "Synthesis combines all three: strategic framing (Claude) + tactical specificity (ChatGPT) + quantitative grounding (Gemini).",
    },
  ],
};

export const MOCK_QUERY_HISTORY: { id: string; prompt: string; date: string; confidence: number }[] = [
  {
    id: "q_01hx9z2m3k4n5p6q7r8s9t0u",
    prompt: "What are the best strategies for reducing customer churn?",
    date: "2024-05-01",
    confidence: 89,
  },
  {
    id: "q_02hy0a3n4l5o6p7q8s9t0u1v",
    prompt: "How should we approach product-led growth?",
    date: "2024-04-30",
    confidence: 92,
  },
  {
    id: "q_03iz1b4o5m6p7q8r9t0u1v2w",
    prompt: "What's the best way to structure engineering teams at Series B?",
    date: "2024-04-29",
    confidence: 85,
  },
  {
    id: "q_04ja2c5p6n7q8r9s0u1v2w3x",
    prompt: "Explain the pros and cons of microservices vs monolith",
    date: "2024-04-28",
    confidence: 94,
  },
  {
    id: "q_05kb3d6q7o8r9s0t1v2w3x4y",
    prompt: "How to build effective OKRs for a startup?",
    date: "2024-04-27",
    confidence: 88,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "For individuals exploring multi-AI synthesis.",
    features: [
      "10 queries per month",
      "All 3 AI models",
      "Basic synthesis",
      "7-day query history",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For professionals who need reliable, high-confidence answers.",
    features: [
      "Unlimited queries",
      "All 3 AI models",
      "Advanced synthesis with reasoning",
      "Full audit trail",
      "Divergence analysis",
      "90-day history",
      "CSV export",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For teams that need security, scale, and custom integrations.",
    features: [
      "Everything in Pro",
      "Custom AI model selection",
      "SSO & SAML",
      "Dedicated customer success",
      "API access",
      "Custom data retention",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];
