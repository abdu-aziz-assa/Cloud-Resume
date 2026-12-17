# Threat Detection with Amazon GuardDuty

Attacked a deliberately vulnerable web app, then caught the attack with AWS-native threat detection.

## Architecture

![Lab setup: OWASP Juice Shop behind CloudFront, monitored by GuardDuty, deployed with CloudFormation.](../../assets/images/projects/aws-guardduty-architecture.svg)

Lab setup: OWASP Juice Shop behind CloudFront, monitored by GuardDuty, deployed with CloudFormation.

## What I built

- Deployed OWASP Juice Shop, a deliberately vulnerable web app, with CloudFormation behind CloudFront and S3.
- Ran web attacks against it, then reviewed the resulting GuardDuty findings.

## Security takeaways

- Practiced both sides: exploiting web vulnerabilities, then detecting misuse of stolen credentials.
- Learned how GuardDuty turns CloudTrail, VPC, and DNS activity into actionable findings.

## AWS services used

Amazon GuardDuty · CloudFormation · CloudFront · Amazon S3 · OWASP Juice Shop

---

Part of [Abdu-Aziz Assa's portfolio](../../README.md). Completed as a guided [NextWork](https://nextwork.ai) project.
