# AWS IAM: Tag-Based Least Privilege

One JSON policy that lets an intern manage development servers while production stays locked.

![Logged in as the restricted user: stopping the production instance is denied.](../../assets/images/projects/iam-prod-denied.jpg)
*Logged in as the restricted user: stopping the production instance is denied.*

## Architecture

![How the policy, group, user, and instances connect.](../../assets/images/projects/aws-iam-architecture.svg)

How the policy, group, user, and instances connect.

## Walkthrough

1. **Tagged the instances.** I launched two EC2 instances and gave each an `ENV` tag: `production` for one and `development` for the other. Tags make it possible to write permissions by environment instead of by instance ID.
2. **Wrote the policy in JSON.** Every statement defines an *Effect* (allow or deny), the *Actions* it covers, and the *Resources* it applies to:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": "ec2:*",
         "Resource": "*",
         "Condition": { "StringEquals": { "ec2:ResourceTag/ENV": "development" } }
       },
       { "Effect": "Allow", "Action": "ec2:Describe*", "Resource": "*" },
       { "Effect": "Deny", "Action": ["ec2:DeleteTags", "ec2:CreateTags"], "Resource": "*" }
     ]
   }
   ```
3. **Created an account alias** so users sign in with a readable URL instead of the 12-digit account ID.
4. **Created a user group and user.** I attached the policy to the group, so anyone added to it inherits the same permissions, then created an IAM user in that group.
5. **Tested as that user.** Stopping the production instance failed with an authorization error; stopping the development instance worked.

## What I built

- Launched production and development EC2 instances and tagged them by environment.
- Wrote a JSON IAM policy, attached it to a user group, created an account alias, and signed in as the new user to test it.

## Security takeaways

- Least privilege enforced with tag conditions instead of hard-coded instance IDs.
- Explicitly denied creating or deleting tags, so the user can't re-tag production to give themselves access.
- Verified both sides: production actions denied, development actions allowed.

## Screenshots

![The JSON policy: allow EC2 actions only on resources tagged ENV=development, and deny tag changes.](../../assets/images/projects/iam-policy.jpg)
*The JSON policy: allow EC2 actions only on resources tagged ENV=development, and deny tag changes.*

![The same user can stop the development instance.](../../assets/images/projects/iam-dev-allowed.jpg)
*The same user can stop the development instance.*

![EC2 instances tagged production and development.](../../assets/images/projects/iam-tags.jpg)
*EC2 instances tagged production and development.*

## AWS services used

AWS IAM · Amazon EC2 · JSON policies

---

Part of [Abdu-Aziz Assa's portfolio](../../README.md). Completed as a guided [NextWork](https://nextwork.ai) project.
