# Cloud Resume: Abdu-Aziz Assa

My interactive resume and project portfolio: AI applications built with security from the start, plus hands-on AWS cloud security labs.

**Live site:** https://thankful-field-0440c6f10.6.azurestaticapps.net

![How this site is deployed](assets/images/projects/cloud-resume-architecture.svg)

## Featured projects

| Project | What it shows |
|---|---|
| **Boreon: AI Prediction-Market Terminal** ([boreon.trade](https://www.boreon.trade)) | LLM feature with prompt-injection guardrails, a written threat model, and a security CI pipeline (OSV, Gitleaks, OWASP ZAP) |
| **Norra: AI Content-Idea Engine** | Multi-source trend retrieval, OpenAI and Gemini generation, HMAC-signed links, and verified-phone SMS |
| **Style App: AI Fashion Discovery** (team) | Image embeddings with pgvector, JWT identity that closed an IDOR, and a DevSecOps baseline |
| **AWS Cloud Security Labs** | IAM least privilege, GuardDuty threat detection, VPC security, Lambda, S3, QuickSight |

Click any project on the site for screenshots, an architecture diagram, and what I built.

### AWS lab write-ups

- [AWS IAM: Tag-Based Least Privilege](docs/aws-labs/aws-iam.md)
- [Threat Detection with Amazon GuardDuty](docs/aws-labs/aws-guardduty.md)
- [VPC Traffic Flow and Security](docs/aws-labs/aws-vpc-security.md)
- [AWS Virtual Private Cloud (VPC)](docs/aws-labs/aws-vpc.md)
- [Fetch Data with AWS Lambda](docs/aws-labs/aws-lambda.md)
- [Host a Website on Amazon S3](docs/aws-labs/aws-s3-website.md)
- [AWS Analytics with QuickSight](docs/aws-labs/aws-quicksight.md)

## How it works

- Plain HTML, CSS, and JavaScript, with no build step.
- Every push to `main` deploys to **Azure Static Web Apps** through GitHub Actions (`.github/workflows/`).
- `main.tf` holds a Terraform definition of the Azure resources.

## Adding a project

1. Put screenshots and diagrams in `assets/images/projects/`.
2. Open `assets/js/projects.js`, copy one `{ ... }` block, and edit the title, tagline, images, and the **What I built**, **AI angle**, and **Security angle** bullets.
3. Preview locally with `python3 -m http.server`, then open http://localhost:8000.
4. Commit and push; the site redeploys automatically.

## Repository layout

```
index.html                 the page
assets/css/portfolio.css   project cards + detail pop-up styles
assets/js/projects.js      project content (edit this to add projects)
assets/js/portfolio.js     renders the cards and pop-up
assets/images/projects/    screenshots and architecture diagrams
docs/                      project write-ups
```

Site layout based on [HTML5 UP](https://html5up.net) (see `LICENSE.txt` / `README.txt`).
