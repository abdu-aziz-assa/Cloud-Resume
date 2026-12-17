# Fetch Data with AWS Lambda

A serverless API that reads data from DynamoDB.

## Architecture

![API Gateway → Lambda → DynamoDB.](../../assets/images/projects/aws-lambda-architecture.svg)

API Gateway → Lambda → DynamoDB.

## What I built

- Built a Lambda function behind API Gateway that fetches records from a DynamoDB table.

## Security takeaways

- The function can only reach data its IAM execution role allows, and there are no servers to patch.

## AWS services used

AWS Lambda · Amazon API Gateway · Amazon DynamoDB

---

Part of [Abdu-Aziz Assa's portfolio](../../README.md). Completed as a guided [NextWork](https://nextwork.ai) project.
