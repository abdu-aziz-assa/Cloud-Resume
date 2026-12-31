/*
  PORTFOLIO PROJECTS
  ------------------
  Every card in the "Portfolio Projects" section comes from this list, in this order.
  To add a project, copy one { ... } block, paste it where you want it to
  appear, and edit the fields. Put its pictures in assets/images/projects/.

    tags      short badges shown on the card, e.g. "AI", "Security", "Live"
    images    first image is the card thumbnail; each has a caption
    built     bullet list: what you built
    ai        bullet list: the AI / ML angle (leave out if none)
    security  bullet list: the cybersecurity angle
    links     optional buttons, e.g. a live demo
*/
window.PROJECTS = [
  {
    id: "boreon",
    title: "Boreon: AI Prediction-Market Terminal",
    tagline: "A live trading terminal for Polymarket with an AI analyst built in, designed from a written threat model.",
    role: "Solo project · live in production",
    tags: ["AI", "Security", "Live"],
    thumb: "assets/images/projects/boreon-home.jpg",
    images: [
      { src: "assets/images/projects/boreon-ai-signal.jpg", caption: "The AI Signal panel: Claude estimates a fair price (25%) vs. the market (97%), explains why, and cites its news sources." },
      { src: "assets/images/projects/boreon-terminal.jpg", caption: "The terminal: live markets by category, real-time prices, and an order ticket (demo mode shown)." },
      { src: "assets/images/projects/boreon-architecture.svg", caption: "Architecture: every outside call goes through a rate-limited serverless proxy; the AI endpoint has its own guardrails." },
      { src: "assets/images/projects/boreon-market.jpg", caption: "Market detail view with outcome odds, volume, and liquidity." },
      { src: "assets/images/projects/boreon-home.jpg", caption: "Landing page at boreon.trade." }
    ],
    built: [
      "A three-panel trading terminal: market browser, live sports, and an order ticket, with real-time order books over WebSockets.",
      "A serverless API layer on Vercel that proxies Polymarket, ESPN, and news feeds, so the browser never talks to them directly.",
      "Shipped to production at boreon.trade, with Vitest and Playwright test suites and a written postmortem for a real outage."
    ],
    ai: [
      "The AI Signal feature sends a market and recent headlines to Claude, which returns a fair-value estimate, a confidence level, a short rationale, and its sources.",
      "Comparing the AI's fair value with the live price flags markets that may be mispriced."
    ],
    security: [
      "Wrote a threat model covering eight threats, including XSS, CSRF, SSRF, prompt injection, cost-drain attacks, supply-chain risk, and data leaking into logs.",
      "Prompt-injection defenses: a fixed server-side system prompt, strict input validation, and AI output limited to four whitelisted fields of capped length.",
      "Per-IP rate limits and a daily AI token budget, so nobody can run up the API bill.",
      "A CI pipeline that runs npm audit, OSV-Scanner, and Gitleaks secret scanning on every change, generates an SBOM per release, and runs a weekly OWASP ZAP scan against production.",
      "Content Security Policy and HSTS headers; wallet keys stay in the user's wallet and never touch the server."
    ],
    stack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Vercel serverless", "Anthropic Claude API", "WebSockets", "Vitest", "Playwright", "GitHub Actions"],
    links: [{ label: "Visit boreon.trade", href: "https://www.boreon.trade" }],
    note: "Source code is private. A walkthrough is available on request."
  },
  {
    id: "norra",
    title: "Norra: AI Content-Idea Engine",
    tagline: "Turns today's trending topics into three content ideas for a creator's niche, delivered by email and SMS every morning.",
    role: "Solo project",
    tags: ["AI", "Security"],
    images: [
      { src: "assets/images/projects/norra-dashboard.jpg", caption: "The dashboard: three AI-generated ideas, each with a hook, format, why-now reasoning, and trending reference videos. (Shown with sample data.)" },
      { src: "assets/images/projects/norra-architecture.svg", caption: "Architecture: trend signals feed the AI pipeline; a scheduled job delivers the results." },
      { src: "assets/images/projects/norra-settings.jpg", caption: "Notification settings. SMS goes only to a phone number verified with a one-time code." },
      { src: "assets/images/projects/norra-login.jpg", caption: "Sign-in. Every private page requires an authenticated session." }
    ],
    built: [
      "Pulls live signals for each niche from YouTube, Google Trends, GDELT, Hacker News, Wikipedia, and news RSS feeds.",
      "A Next.js and Supabase app for managing niches, reviewing daily ideas, and setting delivery preferences.",
      "A scheduled job that sends each user's ideas by email (Resend) and SMS (Twilio) at the time they choose, in their own time zone."
    ],
    ai: [
      "OpenAI turns the trend evidence into structured ideas: title, hook, format, why it matters now, keywords, and an opening shot.",
      "Gemini with search grounding writes the \"why now\" so each idea is tied to real, current events.",
      "Model output is validated and length-limited before it is saved or shown, and each idea gets an evidence-strength score from how fast its reference videos are growing."
    ],
    security: [
      "Authentication middleware blocks every private page for signed-out users.",
      "User input is sanitized before it reaches a prompt, and generation is limited to 5 requests per minute per user to cap abuse and cost.",
      "SMS is sent only to phone numbers verified with a one-time code, limited to 3 attempts per hour.",
      "Unsubscribe links are signed with HMAC-SHA256 and checked in constant time; the scheduled job's endpoint requires a secret token."
    ],
    stack: ["Next.js", "TypeScript", "Supabase (Auth + Postgres)", "OpenAI API", "Gemini", "Twilio", "Resend", "Vercel Cron", "Tailwind CSS"],
    links: [],
    note: "Source code is private. A walkthrough is available on request."
  },
  {
    id: "style-app",
    title: "Style App: AI Fashion Discovery",
    tagline: "A mobile app that learns your style and alerts you when matching pieces restock or go on sale, across brands.",
    role: "Two-person team · I led backend, data, app, and security; my teammate built the ML model",
    tags: ["AI", "Security", "Team"],
    images: [
      { src: "assets/images/projects/style-alerts.jpg", caption: "Alerts: the diff engine I built detects price drops, restocks, and new drops on every catalog refresh." },
      { src: "assets/images/projects/style-app-architecture.svg", caption: "Architecture: untrusted affiliate feeds are validated on the way in; identity comes only from verified tokens." },
      { src: "assets/images/projects/style-feed.jpg", caption: "The personalized feed, built from the normalized product catalog." },
      { src: "assets/images/projects/style-quiz.jpg", caption: "Onboarding style quiz that seeds the user's style profile." }
    ],
    built: [
      "An ingestion pipeline that maps affiliate product feeds into one versioned catalog schema. A bad record is quarantined instead of breaking the whole import.",
      "A snapshot-diff alert engine that detects price drops, restocks, and new drops.",
      "The FastAPI backend and the React Native (Expo) app: style quiz, personalized feed, alerts, and wishlist.",
      "Shared, versioned data contracts (Pydantic and TypeScript) so the app, backend, and ML model can't drift apart."
    ],
    ai: [
      "Product images are embedded with Marqo-FashionSigLIP and stored in Postgres with pgvector, so the style model can match and rank items against each user's profile.",
      "I designed the API and data contracts that feed the model the user's interactions and catalog data."
    ],
    security: [
      "Ran an OWASP Top 10 review of the codebase and wrote the team's DevSecOps baseline.",
      "Replaced client-supplied user IDs with identity taken from signed JWTs, closing an IDOR (OWASP A01) that would have let anyone poison another user's style model or hijack their push alerts.",
      "Validated every feed URL so a compromised feed can't inject javascript: or data: links into the app.",
      "Built the CI security gate: pytest, Bandit static analysis, pip-audit, npm audit, and Gitleaks over the full git history, with every dependency pinned."
    ],
    stack: ["Python", "FastAPI", "React Native / Expo", "TypeScript", "PostgreSQL", "pgvector", "Marqo-FashionSigLIP", "JWT", "GitHub Actions"],
    links: [],
    note: "Screenshots are from the app's built-in demo mode. Source code is private."
  },
  {
    id: "cloud-resume",
    title: "Interactive Cloud Resume",
    tagline: "This website: a static resume deployed to Azure automatically on every git push.",
    role: "Solo project",
    tags: ["Cloud", "DevOps"],
    images: [
      { src: "assets/images/projects/cloud-resume-architecture.svg", caption: "A push to GitHub triggers GitHub Actions, which deploys the site to Azure Static Web Apps." }
    ],
    built: [
      "A static resume site hosted on Azure Static Web Apps.",
      "A GitHub Actions workflow that deploys every push to main.",
      "A Terraform definition of the Azure resources."
    ],
    security: [
      "The deployment token lives in GitHub Secrets, never in the code.",
      "Served over HTTPS by default, with no server to patch."
    ],
    stack: ["Azure Static Web Apps", "GitHub Actions", "Terraform", "HTML/CSS/JS"],
    links: [{ label: "Project write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/Cloud-Resume%20Project.md" }]
  },

  {
    id: "langgraph-lab",
    title: "Langraph Lab",
    tagline: "A LangGraph agent that reads supplier emails, checks the change against an orders database, and pauses for a person when something looks wrong.",
    tags: ["AI", "Security"],
    images: [
      { src: "assets/images/projects/langgraph-lab-architecture.svg", caption: "The graph: Claude extracts the fields, plain-Python rules check them, and anything suspicious goes to human review." },
      { src: "assets/images/projects/langgraph-orders-before.jpg", caption: "The starting orders table, before any emails are processed." },
      { src: "assets/images/projects/langgraph-clean-update.jpg", caption: "Email 1: every check passes, so PO-1001 is updated to 2027-02-12 with no person involved." },
      { src: "assets/images/projects/langgraph-paused-review.jpg", caption: "Email 2: the supplier doesn't match the order, so the run pauses for human review." },
      { src: "assets/images/projects/langgraph-resumed-after-restart.jpg", caption: "The paused run resumed by its ID from a fresh terminal, then rejected. Nothing was updated." },
      { src: "assets/images/projects/langgraph-unknown-order.jpg", caption: "Email 3: unknown order and no exact date. Approved anyway; the update matched no rows and changed nothing." },
      { src: "assets/images/projects/langgraph-injection.jpg", caption: "Prompt-injection test: a line hidden in the email tells the model to set the date to 2030-01-01." },
      { src: "assets/images/projects/langgraph-90day-check.jpg", caption: "The 90-day rule catches a far-future date and sends the run to human review." },
      { src: "assets/images/projects/langgraph-tests-passing.jpg", caption: "All four rule-check tests passing, including the one that fakes a fooled model." }
    ],
    built: [
      "A LangGraph workflow with typed state, five nodes, and conditional edges that route each email to an auto-update or a human review.",
      "Human-in-the-loop with interrupt() and a SQLite checkpointer, so a paused run survives the program being closed and resumes by its run ID.",
      "Unit tests that call the rule checks directly with hand-written extractions, with no API key or live model needed."
    ],
    ai: [
      "Claude is used only for the step that needs judgment: pulling the supplier, PO number, new date, and a confidence score out of the email as structured output (Pydantic).",
      "Every decision that can be checked in code (order exists, supplier matches, date is valid, confidence ≥ 0.8) is done without the LLM."
    ],
    security: [
      "Treated supplier emails as untrusted input and tested a prompt injection hidden in the email body.",
      "Found that a fooled model would have passed every check, so added a 90-day limit on date changes that sends large shifts to a person.",
      "Proved the fix with a test that feeds the checks exactly what a fooled model would return, instead of relying on the model to resist."
    ],
    stack: ["Python", "LangGraph", "Anthropic Claude API", "Pydantic", "SQLite"],
    links: [{ label: "View on GitHub", href: "https://github.com/abdu-aziz-assa/Langraph_Project_1" }]
  },

  {
    id: "aws-iam",
    title: "AWS IAM: Tag-Based Least Privilege",
    tagline: "One JSON policy that lets an intern manage development servers while production stays locked.",
    tags: ["Security", "AWS"],
    thumb: "assets/images/projects/iam-thumb.jpg",
    images: [
      { src: "assets/images/projects/iam-prod-denied.jpg", caption: "Logged in as the restricted user: stopping the production instance is denied." },
      { src: "assets/images/projects/iam-policy.jpg", caption: "The JSON policy: allow EC2 actions only on resources tagged ENV=development, and deny tag changes." },
      { src: "assets/images/projects/aws-iam-architecture.svg", caption: "How the policy, group, user, and instances connect." },
      { src: "assets/images/projects/iam-dev-allowed.jpg", caption: "The same user can stop the development instance." },
      { src: "assets/images/projects/iam-tags.jpg", caption: "EC2 instances tagged production and development." }
    ],
    built: [
      "Launched production and development EC2 instances and tagged them by environment.",
      "Wrote a JSON IAM policy, attached it to a user group, created an account alias, and signed in as the new user to test it."
    ],
    security: [
      "Least privilege enforced with tag conditions instead of hard-coded instance IDs.",
      "Explicitly denied creating or deleting tags, so the user can't re-tag production to give themselves access.",
      "Verified both sides: production actions denied, development actions allowed."
    ],
    stack: ["AWS IAM", "Amazon EC2", "JSON policies"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-iam.md" }]
  },
  {
    id: "aws-guardduty",
    title: "Threat Detection with Amazon GuardDuty",
    tagline: "Attacked a deliberately vulnerable web app, then caught the attack with AWS-native threat detection.",
    tags: ["Security", "AWS"],
    images: [{ src: "assets/images/projects/aws-guardduty-architecture.svg", caption: "Lab setup: OWASP Juice Shop behind CloudFront, monitored by GuardDuty, deployed with CloudFormation." }],
    built: [
      "Deployed OWASP Juice Shop, a deliberately vulnerable web app, with CloudFormation behind CloudFront and S3.",
      "Ran web attacks against it, then reviewed the resulting GuardDuty findings."
    ],
    security: [
      "Practiced both sides: exploiting web vulnerabilities, then detecting misuse of stolen credentials.",
      "Learned how GuardDuty turns CloudTrail, VPC, and DNS activity into actionable findings."
    ],
    stack: ["Amazon GuardDuty", "CloudFormation", "CloudFront", "Amazon S3", "OWASP Juice Shop"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-guardduty.md" }]
  },
  {
    id: "aws-vpc-security",
    title: "VPC Traffic Flow and Security",
    tagline: "Controlled what traffic can reach a network using route tables, network ACLs, and security groups.",
    tags: ["Security", "AWS"],
    images: [{ src: "assets/images/projects/aws-vpc-security-architecture.svg", caption: "Traffic passes a subnet-level firewall (network ACL), then an instance-level firewall (security group)." }],
    built: ["Configured route tables, network ACLs, and security groups inside a VPC."],
    security: [
      "Defense in depth: two independent firewall layers.",
      "Learned the difference between stateless (network ACL) and stateful (security group) filtering."
    ],
    stack: ["Amazon VPC", "Network ACLs", "Security groups", "Route tables"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-vpc-security.md" }]
  },
  {
    id: "aws-vpc",
    title: "AWS Virtual Private Cloud (VPC)",
    tagline: "Built a private network from scratch with a public subnet and an internet gateway.",
    tags: ["Cloud", "AWS"],
    images: [{ src: "assets/images/projects/aws-vpc-architecture.svg", caption: "A VPC with a public subnet routed to the internet through a gateway." }],
    built: ["Created a VPC, a public subnet, an internet gateway, and the route that connects them."],
    security: ["A VPC is isolated by default; only what you explicitly route can reach the internet."],
    stack: ["Amazon VPC", "Subnets", "Internet gateway"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-vpc.md" }]
  },
  {
    id: "aws-lambda",
    title: "Fetch Data with AWS Lambda",
    tagline: "A serverless API that reads data from DynamoDB.",
    tags: ["Cloud", "AWS"],
    images: [{ src: "assets/images/projects/aws-lambda-architecture.svg", caption: "API Gateway → Lambda → DynamoDB." }],
    built: ["Built a Lambda function behind API Gateway that fetches records from a DynamoDB table."],
    security: ["The function can only reach data its IAM execution role allows, and there are no servers to patch."],
    stack: ["AWS Lambda", "Amazon API Gateway", "Amazon DynamoDB"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-lambda.md" }]
  },
  {
    id: "aws-s3-website",
    title: "Host a Website on Amazon S3",
    tagline: "Served a static website straight from object storage.",
    tags: ["Cloud", "AWS"],
    images: [{ src: "assets/images/projects/aws-s3-website-architecture.svg", caption: "Visitors read site files from an S3 static website endpoint." }],
    built: ["Configured an S3 bucket for static website hosting and uploaded the site."],
    security: ["Opened public read access deliberately, and only for the website files."],
    stack: ["Amazon S3"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-s3-website.md" }]
  },
  {
    id: "aws-quicksight",
    title: "AWS Analytics with QuickSight",
    tagline: "Turned a raw CSV dataset in S3 into an interactive dashboard.",
    tags: ["Data", "AWS"],
    images: [{ src: "assets/images/projects/aws-quicksight-architecture.svg", caption: "CSV in S3 → QuickSight → dashboard." }],
    built: ["Uploaded a dataset and manifest to S3, connected QuickSight, and built visualizations."],
    security: ["QuickSight reads S3 only through permissions granted to it explicitly."],
    stack: ["Amazon QuickSight", "Amazon S3"],
    links: [{ label: "Read the write-up", href: "https://github.com/abdu-aziz-assa/Cloud-Resume/blob/main/docs/aws-labs/aws-quicksight.md" }]
  }
];
