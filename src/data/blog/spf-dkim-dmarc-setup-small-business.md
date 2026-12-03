---
title: "How to Set Up SPF, DKIM and DMARC for a Small Business Domain"
metaTitle: "SPF, DKIM and DMARC Setup Guide | IT Support Bee"
description: "Set up SPF, DKIM and DMARC in the right order for Google Workspace or Microsoft 365, without breaking mail from your CRM, website or billing tools."
pubDate: 2026-12-01
author: "Mushfiqur Rahman"
category: "Deliverability"
image: "/blog/spf-dkim-dmarc-setup-small-business.png"
imageAlt: "Diagram card showing SPF, DKIM and DMARC as three DNS records protecting a business domain"
---

To set up email authentication for a small business, list every service that sends mail as your domain, publish one SPF record that covers them, turn on DKIM signing in each service, and then add a DMARC record that starts in monitoring mode (`p=none`). Move DMARC to `quarantine` or `reject` only after its reports show your real mail passing.

This guide is for business owners and office managers who use Google Workspace or Microsoft 365 and want to know what each record does and the order to change them in. It does not give one record to copy: the right values depend on the services that send your mail.

## What SPF, DKIM and DMARC each do

| Record | Where it lives                    | What it proves                                                          |
| ------ | --------------------------------- | ----------------------------------------------------------------------- |
| SPF    | TXT record on your domain         | Which servers may send mail for the domain in the message envelope       |
| DKIM   | TXT or CNAME at `selector._domainkey` | That the message was signed by a key published for that domain, and not changed in transit |
| DMARC  | TXT record at `_dmarc.yourdomain` | What receivers should do when neither SPF nor DKIM passes *and aligns* with the visible From address |

Alignment is the part most often missed. A CRM can pass SPF and DKIM for its own domain while your DMARC still fails, because neither authenticated domain matches the `From:` address your customers see.

## Step 1: list every service that sends as your domain

Before touching DNS, write down every system that sends email showing your domain in the From address:

- Staff mailboxes (Google Workspace or Microsoft 365)
- Website contact forms and online store notifications
- CRM and email marketing tools
- Invoicing, booking and help desk software
- Scanners or line-of-business applications that send through a relay

Ask finance, sales and operations, not only IT. A forgotten billing tool is the most common reason a DMARC rollout blocks legitimate mail.

## Step 2: publish a single SPF record

A domain must have **only one** SPF record. If two TXT records start with `v=spf1`, receivers treat SPF as a permanent error. Merge senders into one record instead.

An illustrative record for a business that sends through Google Workspace and one marketing platform:

```text
v=spf1 include:_spf.google.com include:servers.marketing-vendor.example ~all
```

A Microsoft 365 business would use `include:spf.protection.outlook.com` instead of the Google entry. Take the include value for each other vendor from that vendor's own documentation.

Two limits to watch:

- **10 DNS lookups.** [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208) caps SPF at 10 lookups (each `include`, `a`, `mx` and `redirect` counts, including nested ones). Exceeding it makes SPF fail for everyone.
- **`~all` versus `-all`.** Soft fail (`~all`) is the safer starting point while you confirm the sender list.

References: [Google: Set up SPF](https://knowledge.workspace.google.com/admin/security/set-up-spf), [Microsoft: Set up SPF](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-spf-configure).

## Step 3: turn on DKIM in each sending service

DKIM is enabled per service, not once per domain.

- **Google Workspace:** in the Admin console, generate a DKIM key for the domain, publish the TXT record it shows (by default at `google._domainkey`), wait for DNS to update, then click **Start authentication**. See [Google: Set up DKIM](https://knowledge.workspace.google.com/admin/security/set-up-dkim).
- **Microsoft 365:** publish the two CNAME records (`selector1._domainkey` and `selector2._domainkey`) with the values shown for your tenant, then enable DKIM signing for the domain. See [Microsoft: Configure DKIM](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dkim-configure).
- **CRM, marketing and billing tools:** look for "domain authentication" or "custom sending domain" settings. They usually supply CNAME records that let the tool sign as your domain.

## Step 4: add DMARC in monitoring mode

Start with a policy that asks for reports but does not affect delivery:

```text
v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.example
```

Publish it as a TXT record at `_dmarc.yourdomain.example`. Use a mailbox or a DMARC reporting service that can process the daily aggregate reports, because they arrive as compressed XML.

References: [Google: Set up DMARC](https://knowledge.workspace.google.com/admin/security/set-up-dmarc), [Microsoft: Set up DMARC](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure).

## Step 5: read the reports, then tighten the policy

Review reports for at least a few weeks of normal business activity, including month-end invoicing or any monthly campaign. For each source that fails:

1. Identify the service from its sending IP or hostname.
2. If it is legitimate, configure its DKIM or custom return-path, then confirm it passes and aligns.
3. If it is not yours, leave it failing: that is what DMARC is for.

When legitimate mail passes consistently, move to `p=quarantine`, optionally with `pct=` to apply it to part of the traffic first, and later to `p=reject`. Keep receiving reports after enforcement so a new tool does not fail unnoticed.

## Mistakes that break business mail

| Mistake                                         | What happens                                         |
| ----------------------------------------------- | ---------------------------------------------------- |
| Adding a second SPF record for a new tool       | SPF returns a permanent error for all mail           |
| Jumping straight to `p=reject`                  | Invoices or form notifications are rejected silently |
| Turning on DKIM in DNS but not in the service   | Messages are still sent unsigned                     |
| Copying another company's records               | Authorizes the wrong services, misses your own       |
| Deleting the old provider's records during a migration too early | Mail still in transit fails authentication |

## Common questions

### Do small businesses really need DMARC?

Yes, if you send email to customers. Google and Yahoo require DMARC for bulk senders, and receivers use it to separate your real mail from spoofed messages. A `p=none` record is a low-risk first step.

### Will SPF, DKIM and DMARC stop my emails going to spam?

They establish that your mail is genuinely from your domain, which receivers expect. Content, sending volume, recipient engagement and reputation still influence filtering. See [why business emails go to spam](/blog/business-emails-going-to-spam/) for the wider checklist.

### How long do DNS changes take to work?

Usually minutes to a few hours, depending on the record's TTL. Test with a fresh message and read its Authentication-Results header rather than relying on a DNS lookup alone.

### Can I set this up myself?

Many businesses can, using the provider guides above. Get help when you have several sending tools, an SPF record near the lookup limit, or mail already being rejected.

## Get help with email authentication

IT Support Bee sets up and audits SPF, DKIM and DMARC as part of [email deliverability support](/services/email-deliverability/). Send your domain name, the services that send mail for it and any bounce messages to **hello@itsupportbee.com**, or [book a call](/contact/). Never send passwords or DNS login details by email.
