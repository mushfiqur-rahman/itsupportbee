---
title: "Email Bounce Codes Explained: What 550, 554 and 421 Errors Mean"
metaTitle: "Email Bounce Codes Explained | IT Support Bee"
description: "Read SMTP bounce messages such as 550 5.1.1, 550 5.7.1, 554 5.7.5 and 421 4.7.0, tell temporary from permanent failures, and know who needs to fix each."
pubDate: 2026-12-01
author: "Mushfiqur Rahman"
category: "Deliverability"
image: "/blog/email-bounce-codes-explained.png"
imageAlt: "Card showing common SMTP bounce codes such as 550 and 421"
---

An email bounce code tells you who rejected a message and why. Codes starting with **4** (such as 421 or 451) are temporary: the sending server will usually retry. Codes starting with **5** (such as 550 or 554) are permanent: the message will not be delivered until something changes. The three-part code after it, such as **5.7.1**, narrows the cause: `x.1.x` is an address problem, `x.7.x` is a security or policy problem.

This guide is for business owners and staff who receive a "Mail delivery failed" or "Undeliverable" message and want to know whether to fix the address, their own settings, or ask the recipient's IT team.

## How to read a bounce message

A bounce, also called a non-delivery report (NDR), usually contains:

- **The server that rejected it**, such as `mx.recipient-example.com`. If that is the recipient's server, the problem is on their side or with how they view your mail.
- **The basic SMTP code**, defined in [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321), for example `550`.
- **The enhanced status code**, defined in [RFC 3463](https://www.rfc-editor.org/rfc/rfc3463), for example `5.7.1`.
- **A text explanation** written by the rejecting system. This is often the most useful part.

| First digit | Meaning              | What to do                                         |
| ----------- | -------------------- | -------------------------------------------------- |
| 2           | Success              | Nothing                                            |
| 4           | Temporary failure    | Wait; the server retries. Investigate if it persists for hours |
| 5           | Permanent failure    | Fix the cause, then resend                         |

## Common bounce codes and their usual causes

| Code (example)       | Usual meaning                                          | Who fixes it                       |
| -------------------- | ------------------------------------------------------ | ---------------------------------- |
| 550 5.1.1            | Recipient address does not exist                       | Sender: check spelling or the contact |
| 550 5.1.10 / 5.4.1   | Recipient not found or relay denied by the recipient's domain | Sender checks address; recipient IT if address is correct |
| 552 5.2.2            | Recipient mailbox is full                              | Recipient                          |
| 550 5.7.1            | Rejected by policy: blocked sender, spam filter or not permitted | Depends on the text; often sender reputation or recipient rules |
| 550 5.7.26 / 5.7.27  | Failed authentication (DMARC, SPF or DKIM) at some receivers | Sender: fix [SPF, DKIM and DMARC](/blog/spf-dkim-dmarc-setup-small-business/) |
| 554 5.7.5            | Permanent authentication or policy error               | Sender, usually authentication     |
| 550 5.1.8 / 5.7.705  | Microsoft 365 user or tenant blocked from sending, often after suspected spam | Sender's admin; check for a compromised account first |
| 421 4.7.0 / 4.7.28   | Temporary deferral; rate limited or suspicious traffic | Sender: slow down, check reputation |
| 451 4.7.1            | Greylisting or temporary policy deferral               | Usually resolves on retry          |

Exact meanings vary by provider. Microsoft documents [Exchange Online NDR codes](https://learn.microsoft.com/en-us/troubleshoot/exchange/email-delivery/ndr/non-delivery-reports-in-exchange-online) and Google documents [Gmail SMTP errors and codes](https://knowledge.workspace.google.com/admin/support/troubleshooting/gmail-smtp-errors-and-codes). Search the exact code and text from your bounce in those references.

## A quick diagnosis path

1. **Is the address correct?** Most 5.1.x bounces are typos or a contact who has left their company.
2. **Did only one recipient domain reject it?** Then the cause is that receiver's policy or how it rates your domain. Share the bounce with their IT team.
3. **Do many domains reject it with 5.7.x?** Then check your own authentication, sending reputation and whether your account has been compromised and sent spam. See [what to do if a business email account is hacked](/blog/hacked-business-email-account-what-to-do/).
4. **Is it a 4xx code?** Wait. If it continues for several hours, investigate as a 5xx.
5. **Is it from a CRM or website form, not Outlook or Gmail?** Check that service's logs and its domain authentication settings.

## What to send when asking for help

- The full bounce message, including the technical details section
- The sender and recipient addresses (redact personal data if sharing outside the business)
- Which application sent the message
- When it started and whether other recipients are affected

Never include passwords or verification codes.

## Common questions

### What does "550 5.7.1 message rejected" mean?

The receiving server refused the message under a policy rule. The text that follows explains which rule: a blocked sender, a spam filter decision, an authentication failure or a recipient restriction.

### Why do I get bounces for emails I never sent?

This is often backscatter: someone spoofed your address and receivers bounced the forged messages to you. A [DMARC policy](/blog/spf-dkim-dmarc-setup-small-business/) helps receivers reject spoofed mail. If the bounces show messages from your real mailbox, treat it as a possible compromise.

### Will a soft bounce eventually deliver?

Often yes. The sending server retries for a period, usually up to a day or more, before giving up and sending a final failure.

### My emails go to spam but do not bounce. Is that the same problem?

No. A bounce means the message was refused. Spam placement means it was accepted and filtered. See [why business emails go to spam](/blog/business-emails-going-to-spam/).

## Get help with delivery failures

IT Support Bee diagnoses bounces, blocklists and authentication failures as part of [email deliverability support](/services/email-deliverability/). Email **hello@itsupportbee.com** with the full bounce message and which application sent the original, or [book a call](/contact/).
