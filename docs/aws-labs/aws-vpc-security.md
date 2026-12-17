# VPC Traffic Flow and Security

Controlled what traffic can reach a network using route tables, network ACLs, and security groups.

## Architecture

![Traffic passes a subnet-level firewall (network ACL), then an instance-level firewall (security group).](../../assets/images/projects/aws-vpc-security-architecture.svg)

Traffic passes a subnet-level firewall (network ACL), then an instance-level firewall (security group).

## What I built

- Configured route tables, network ACLs, and security groups inside a VPC.

## Security takeaways

- Defense in depth: two independent firewall layers.
- Learned the difference between stateless (network ACL) and stateful (security group) filtering.

## AWS services used

Amazon VPC · Network ACLs · Security groups · Route tables

---

Part of [Abdu-Aziz Assa's portfolio](../../README.md). Completed as a guided [NextWork](https://nextwork.ai) project.
