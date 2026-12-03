---
title: "Business Email Account Hacked? What to Do in the First Hour"
metaTitle: "Hacked Business Email: What to Do First | IT Support Bee"
description: "A first-hour response plan for a compromised Microsoft 365 or Google Workspace mailbox: contain access, find forwarding rules, warn finance and recover safely."
pubDate: 2026-12-01
author: "Mushfiqur Rahman"
category: "IT Support"
image: "/blog/hacked-business-email-account-what-to-do.png"
imageAlt: "Incident checklist card for a compromised business email account"
---

If a business email account is hacked, first stop the attacker's access: reset the password from an admin account, sign the user out of all sessions, and check MFA methods. Then look for mailbox rules and forwarding the attacker added, warn your finance team and key contacts about possible fake payment requests, and keep evidence before deleting anything.

This guide is for small-business owners and administrators using Microsoft 365 or Google Workspace. It covers the first hour and the following day. If money has already been sent to a fraudulent account, contact your bank immediately: speed matters more than anything else here.

## Signs a mailbox has been compromised

- Contacts receive messages or invoices you did not send
- Replies go missing, or messages are in Archive, RSS Feeds or Deleted Items unexpectedly
- New inbox rules or forwarding addresses you did not create
- Sign-in alerts from unfamiliar locations or devices
- The account is suddenly blocked from sending because of suspected spam

## First hour: contain access

Work from a separate, known-good administrator account and device.

1. **Reset the password** to a new, unique one. Do not tell the user over the compromised mailbox.
2. **Sign out all sessions.** A password reset alone may not end sessions that are already active. In Microsoft 365, revoke sessions for the user; in Google Workspace, use the admin option to sign the user out.
3. **Review MFA and recovery methods.** Remove phone numbers, authenticator apps or recovery emails the user did not add. Attackers often register their own method to get back in.
4. **Block sign-in temporarily** if you cannot yet confirm the account is clean.

## Find what the attacker changed

Attackers who target businesses usually want to intercept payments, not just send spam. Check:

| Where to look            | What to look for                                                              |
| ------------------------ | ----------------------------------------------------------------------------- |
| Inbox rules              | Rules that delete, move or mark as read messages containing "invoice", "payment" or a client name |
| Forwarding               | Mailbox-level or rule-based forwarding to an external address                 |
| Sent items and Deleted items | Messages to clients or suppliers you did not write                        |
| Connected apps           | Third-party apps granted access to mail or files                              |
| Delegates and signatures | New delegates, changed signature with different bank details                  |

Remove anything malicious, but **record it first** (screenshots, rule names, forwarding addresses, timestamps). You may need it for your bank, insurer or a police report.

Microsoft's guide to [responding to a compromised email account](https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account) lists the admin steps for Microsoft 365.

## Protect the money

Business email compromise (BEC) is about payment fraud. Within the first hour:

- Tell finance and anyone who approves payments to **pause changes to supplier bank details** and verify any payment request by phone, using a number you already had.
- Warn clients or suppliers who received suspicious messages from the account. Call key ones rather than emailing.
- If a payment has been sent, contact your bank's fraud team at once and ask about recalling the transfer.
- In the United States, report the incident to the FBI's [Internet Crime Complaint Center (IC3)](https://www.ic3.gov/). Other countries have equivalent reporting services.

## The next day: check scope and recover

- **Review sign-in logs** to see when the attacker first got in and from where.
- **Check other accounts.** The same phishing email may have reached colleagues. Look for the same rules or sign-ins on other mailboxes.
- **Search for the phishing message** that started it and remove copies from other inboxes.
- **Check the user's device** for malware if the password may have been captured there.
- **Confirm mail flow and reputation.** A compromised account that sent spam can harm deliverability. See [why business emails go to spam](/blog/business-emails-going-to-spam/).

## Prevent a repeat

| Control                                   | Why it helps                                                    |
| ----------------------------------------- | --------------------------------------------------------------- |
| MFA for every user, especially admins     | A stolen password alone is no longer enough                     |
| Block automatic external forwarding       | Stops silent mail theft through rules                           |
| Restrict which apps users can authorize   | Reduces consent-phishing access                                 |
| Payment verification process              | Bank-detail changes confirmed by a known phone number           |
| DMARC on your domain                      | Makes it harder to spoof your domain to your customers          |

See the [small-business MFA rollout guide](/blog/mfa-rollout-small-business/) and [SPF, DKIM and DMARC setup](/blog/spf-dkim-dmarc-setup-small-business/).

## Common questions

### Is changing the password enough?

No. Existing sessions, attacker-added MFA methods, inbox rules, forwarding and app permissions can all survive a password change.

### Should I delete the hacked account?

Usually not. Deleting it destroys evidence and the mailbox your business needs. Contain it, clean it and keep records.

### Do I have to tell my clients?

Tell anyone who may have received fraudulent messages from the account so they do not act on them. Depending on your location, industry and the data involved, you may also have legal notification duties; check with a legal adviser.

### How did they get in?

Most often through a phishing page that captured the password, reuse of a password exposed elsewhere, or approval of a fake MFA prompt. Sign-in logs usually show which.

## Get urgent help

IT Support Bee provides [remote IT support](/services/remote-it-support/) for Microsoft 365 and Google Workspace, including compromised mailbox clean-up and hardening afterwards. Email **hello@itsupportbee.com** from an account that is not compromised, with the affected address and when you noticed the problem, or [book a call](/contact/). Never send passwords or recovery codes.
