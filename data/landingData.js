/**
 * Centralized content & brand configuration for Kavya Labs (Week 1 Landing Page).
 * Founders and reviewers can edit copy, metrics, links, and workflow examples here
 * without modifying any React component JSX.
 */

export const brand = {
  name: "Kavya Labs",
  tagline: "Built in Bengaluru · AI Workflow Infrastructure",
  location: "Bengaluru, Karnataka, India",
  email: "hello@kavyalabs.ai",
  mission:
    "Grounded AI workflow infrastructure built in Bengaluru for fast-moving teams that require auditability and speed.",
};

export const seo = {
  title: "Kavya Labs — Grounded AI Workflows Built in Bengaluru",
  description:
    "Kavya Labs helps fast-moving teams deploy grounded AI copilots across internal docs, customer tickets, and operational data—with full auditability and sub-second latency.",
  openGraph: {
    title: "Kavya Labs — Grounded AI Workflows Built in Bengaluru",
    description:
      "Turn messy enterprise knowledge into reliable AI workflows with source citations, policy guardrails, and sub-second latency.",
    type: "website",
    locale: "en_US",
    siteName: "Kavya Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavya Labs — Grounded AI Workflows Built in Bengaluru",
    description:
      "Turn messy enterprise knowledge into reliable AI workflows with source citations, policy guardrails, and sub-second latency.",
  },
  keywords: [
    "Kavya Labs",
    "Bengaluru AI startup",
    "grounded AI workflows",
    "enterprise AI copilot",
    "RAG infrastructure",
    "AI auditability",
  ],
};

export const navigation = {
  links: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Security", href: "#security" },
    { label: "Contact", href: "#contact" },
  ],
  signInPlaceholder: {
    label: "Sign In",
    badge: "Coming Week 2",
    tooltip:
      "User authentication (NextAuth + Google OAuth) is scheduled for Week 2.",
  },
  primaryCta: {
    label: "Request Early Access",
    targetId: "early-access",
  },
};

export const hero = {
  badge: "Kavya Labs · Bengaluru AI Startup · Investor Preview",
  headline: "Turn messy enterprise knowledge into reliable AI workflows.",
  subheadline:
    "Kavya Labs helps fast-moving teams deploy grounded AI copilots across internal docs, customer tickets, and operational data—with full auditability and sub-second latency.",
  stats: [
    { value: "< 350ms", label: "p95 grounded retrieval" },
    { value: "100%", label: "Source-cited outputs" },
    { value: "SOC 2-ready", label: "Immutable audit trail" },
  ],
  waitlist: {
    inputLabel: "Work email address",
    placeholder: "you@company.com",
    submitLabel: "Get Early Access",
    loadingLabel: "Requesting...",
    successMessage:
      "You're on the Kavya Labs early-access list. We'll reach out shortly.",
    resetLabel: "Add another email",
    helperNote: "Early-access preview · No spam, invite-only onboarding.",
    errors: {
      empty: "Please enter your work email address.",
      invalid: "Please enter a valid email address (e.g. rohan@company.com).",
    },
  },
  workflowShowcase: {
    windowTitle: "Kavya Engine · Live Workflow Preview",
    regionTag: "blr-south-1 · v0.1",
    workflows: [
      {
        id: "support-triage",
        label: "Support Triage",
        sourceTag: "Zendesk + Notion Runbooks",
        prompt:
          "Customer #4821 reports webhook retries failing with HTTP 429 on India-West cluster. What is the escalation path?",
        pipelineSteps: [
          "1. Hybrid vector + BM25 lookup",
          "2. RBAC & PII filter passed",
          "3. Grounded citation check",
        ],
        response:
          "Rate-limit burst cap on `blr-west-gw` was lowered to 120 req/s in v2.4. Apply temporary tier override `enterprise_burst_2x`, replay queued webhooks from the dead-letter queue, and notify @oncall-infra if p95 queue depth exceeds 60s.",
        citations: [
          "runbook-rate-limits-v2.4.md",
          "inc-2026-091-postmortem",
          "support-sla-tier-matrix.pdf",
        ],
        metrics: {
          latency: "284 ms",
          confidence: "99.2% grounded",
          sourcesCount: "3 verified docs",
        },
      },
      {
        id: "doc-synthesis",
        label: "Doc Synthesis",
        sourceTag: "Confluence + Google Drive",
        prompt:
          "Summarize our RBI data-localization commitments across all vendor agreements signed in Q3–Q4.",
        pipelineSteps: [
          "1. Clause-level semantic scan",
          "2. Cross-doc contradiction check",
          "3. Policy attestation tagged",
        ],
        response:
          "All 4 payment & KYC processors commit to primary storage in Mumbai (`ap-south-1`) and disaster failover in Hyderabad (`ap-south-2`). One draft addendum (`Vendor-PayFlow-Draft`) still lists Singapore log retention—flag for legal review before renewal.",
        citations: [
          "rbi-compliance-playbook.docx",
          "payflow-msa-addendum-v3.pdf",
          "infosec-vendor-register.csv",
        ],
        metrics: {
          latency: "318 ms",
          confidence: "98.7% grounded",
          sourcesCount: "14 clauses checked",
        },
      },
      {
        id: "ops-automation",
        label: "Ops Automation",
        sourceTag: "Jira + GitHub + Postgres",
        prompt:
          "Draft weekly engineering release readiness brief for the Bengaluru checkout squad ahead of Friday deploy.",
        pipelineSteps: [
          "1. PR & Jira sprint aggregation",
          "2. Rollback & alert policy check",
          "3. Structured brief compiled",
        ],
        response:
          "12 of 13 release tickets verified in staging; `CHK-319` (UPI mandate retry) awaits load-test sign-off. Canary flag `upi_retry_v3` defaults to 5% traffic with automatic rollback if error rate crosses 0.4%.",
        citations: [
          "sprint-42-release-board",
          "pr-1842-upi-mandate-fix",
          "canary-slo-thresholds.yaml",
        ],
        metrics: {
          latency: "246 ms",
          confidence: "99.5% grounded",
          sourcesCount: "6 live systems",
        },
      },
    ],
  },
};

export const featuresSection = {
  eyebrow: "Platform Capabilities",
  title: "Built for teams that cannot afford hallucinated answers.",
  subtitle:
    "Every Kavya Labs workflow pairs hybrid retrieval with deterministic guardrails, giving engineering, support, and operations teams answers they can verify in one click.",
  items: [
    {
      id: "source-grounding",
      icon: "FileSearch",
      title: "Inline Source Citations",
      description:
        "Every generated claim links directly to the exact paragraph, ticket ID, or table row it came from. Reviewers verify facts in seconds instead of hunting through folders.",
    },
    {
      id: "policy-guardrails",
      icon: "ShieldCheck",
      title: "Deterministic Guardrails",
      description:
        "Enforce strict schema outputs, confidence thresholds, and automatic refusal when source evidence is missing. Never let a copilot guess on billing, legal, or SLA rules.",
    },
    {
      id: "subsecond-latency",
      icon: "Zap",
      title: "Sub-Second Hybrid Retrieval",
      description:
        "Combine dense embeddings, BM25 keyword precision, and metadata pre-filtering in under 350ms at p95. Built for live customer support queues and internal Slack bots.",
    },
    {
      id: "multi-source-sync",
      icon: "Layers",
      title: "Live Multi-Source Sync",
      description:
        "Connect Notion, Google Drive, Jira, Zendesk, and GitHub with incremental webhook indexing. Permissions and document updates propagate automatically without manual re-uploads.",
    },
    {
      id: "audit-trail",
      icon: "ScrollText",
      title: "Full Execution Audit Logs",
      description:
        "Inspect the exact prompt, retrieved chunks, latency breakdown, and model version for every run. Export structured logs for internal compliance and founder reviews.",
    },
    {
      id: "tenant-isolation",
      icon: "Lock",
      title: "Access-Aware Scoping",
      description:
        "Respect existing document ACLs so teams only retrieve knowledge they are authorized to view. Sensitive HR, finance, and customer records stay strictly compartmentalized.",
    },
  ],
};

export const securitySection = {
  eyebrow: "Security & Trust",
  title: "Enterprise-grade governance from day one.",
  subtitle:
    "Designed in Bengaluru for global startups and regulated teams that require strict data boundaries before putting AI in front of customers or internal operators.",
  pillars: [
    {
      title: "Zero Model Training on Your Data",
      description:
        "Your documents, prompts, and outputs remain isolated to your workspace and are never used to train foundation models.",
    },
    {
      title: "Automatic PII Redaction",
      description:
        "Detect and mask Aadhaar, PAN, phone numbers, and API keys before prompts ever reach external inference endpoints.",
    },
    {
      title: "India & Global Residency Ready",
      description:
        "Configure regional vector storage and routing across Mumbai (ap-south-1), Singapore, or US regions to match compliance mandates.",
    },
    {
      title: "Role-Based Access Foundations",
      description:
        "Built cleanly for OAuth identity and admin audit controls launching in upcoming milestones—without re-architecting your workflows.",
    },
  ],
};

export const howItWorksSection = {
  eyebrow: "How It Works",
  title: "From scattered docs to production AI in three steps.",
  subtitle:
    "Skip months of brittle glue scripts. Go from raw internal knowledge to an auditable team copilot in under 30 minutes.",
  steps: [
    {
      number: "01",
      icon: "Plug",
      title: "Connect Your Sources",
      badge: "~5 min setup",
      description:
        "Link Notion, Google Drive, Zendesk, or GitHub repositories using scoped read-only connectors. Kavya Labs chunks, indexes, and preserves document permissions automatically.",
    },
    {
      number: "02",
      icon: "SlidersHorizontal",
      title: "Ground & Guardrail",
      badge: "Policy-checked",
      description:
        "Define workflow prompts, minimum citation confidence rules, and PII masking policies. Test edge cases against real queries before exposing anything to your team.",
    },
    {
      number: "03",
      icon: "Rocket",
      title: "Ship to Teams",
      badge: "Full telemetry",
      description:
        "Deploy workflows via REST API, Slack, or your internal portal with live latency and citation tracking. Monitor every answer and iterate cleanly as knowledge evolves.",
    },
  ],
  ctaBanner: {
    id: "investor-demo",
    eyebrow: "Early Access · Bengaluru Cohort",
    headline: "Ready to see Kavya Labs on your own workflows?",
    description:
      "We are onboarding design partners and preparing our investor demo cohort. Join the early-access list to schedule a tailored walkthrough with the founding team.",
    primaryCta: "Request Early Access",
    secondaryCta: "Contact Founding Team",
  },
};

export const footer = {
  columns: {
    product: {
      heading: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Early Access", href: "#early-access" },
      ],
    },
    company: {
      heading: "Company",
      links: [
        { label: "About", href: "#top" },
        { label: "Investor Demo", href: "#investor-demo" },
        { label: "Contact", href: "#contact" },
      ],
    },
    legal: {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", modalKey: "privacy" },
        { label: "Terms of Service", modalKey: "terms" },
      ],
    },
  },
  legalModals: {
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Effective Date: December 2026",
      sections: [
        {
          heading: "1. Early-Access Waitlist Information",
          body: "When you submit your work email address on the Kavya Labs landing page, we collect only the email address you provide in order to coordinate early-access onboarding and investor demo walkthroughs.",
        },
        {
          heading: "2. Data Usage & Zero Training Guarantee",
          body: "Kavya Labs does not sell your contact details or use customer operational knowledge to train public foundation models. Access to workspace data is strictly scoped to authorized team workflows.",
        },
        {
          heading: "3. Contact & Deletion Requests",
          body: "You may request updates or deletion of your waitlist contact information at any time by writing to hello@kavyalabs.ai (Bengaluru, Karnataka, India).",
        },
      ],
    },
    terms: {
      title: "Terms of Service",
      lastUpdated: "Effective Date: December 2026",
      sections: [
        {
          heading: "1. Early-Access Preview Scope",
          body: "This website presents the Week 1 public preview of Kavya Labs. Interactive workflow demos shown on the landing page use representative sample data for evaluation and investor demonstration purposes.",
        },
        {
          heading: "2. Acceptable Use",
          body: "Visitors agree not to automate abusive submissions, attempt unauthorized access to unreleased preview endpoints, or misrepresent affiliation with Kavya Labs.",
        },
        {
          heading: "3. Governing Jurisdiction",
          body: "These preview terms are operated by Kavya Labs in Bengaluru, Karnataka, India. Questions regarding enterprise pilot agreements may be directed to hello@kavyalabs.ai.",
        },
      ],
    },
  },
};
