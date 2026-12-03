---
title: "GoDaddy Microsoft 365 Defederation: What It Is and How It Works"
metaTitle: "GoDaddy Microsoft 365 Defederation Guide | IT Support Bee"
description: "Understand GoDaddy-managed Microsoft 365, when to defederate or migrate, and the order of steps that keeps mailboxes licensed and users able to sign in."
pubDate: 2026-12-01
author: "Mushfiqur Rahman"
category: "Email Migration"
image: "/blog/godaddy-microsoft-365-defederation.png"
imageAlt: "Card showing a Microsoft 365 tenant being separated from a reseller-managed sign-in"
---

GoDaddy defederation means taking a Microsoft 365 tenant that GoDaddy sold and manages, and converting it into a tenant you administer directly with Microsoft. Users keep the same mailboxes and data, but sign-in moves from GoDaddy's login page to Microsoft's, and licences are bought from Microsoft or another provider. The order of steps matters: buy and assign new licences **before** cancelling GoDaddy's, or mailboxes can become unlicensed.

This overview is for business owners and administrators who bought "Microsoft 365 from GoDaddy" and now want full admin access, more licence choices, or features GoDaddy's packaging does not expose. It explains the decision and the sequence; the exact steps depend on your tenant.

## How GoDaddy Microsoft 365 differs from a direct tenant

When you buy Microsoft 365 through GoDaddy, Microsoft still hosts the mailboxes, but GoDaddy:

- Acts as the licence provider and partner on the tenant
- Federates your domain so users sign in through a GoDaddy-branded page
- Limits which admin settings you can reach through its own dashboard

Businesses usually notice this when they cannot open parts of the Microsoft 365 admin center, cannot buy a specific Microsoft plan, or find that security features such as conditional access are hard to configure.

## Defederate or migrate to a new tenant?

| Option                                 | What happens                                                                | Suits                                                       |
| -------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Defederate the existing tenant         | Same tenant and mailboxes; sign-in and licensing move away from GoDaddy     | Most small businesses who want direct control with least disruption |
| Migrate to a brand-new tenant          | New tenant, mailboxes and files copied across, DNS cut over                 | Businesses that also want to restructure, rename or merge tenants |
| Move to Google Workspace instead       | Full platform migration                                                     | Teams that have decided to change platform anyway           |

Defederation avoids copying mailbox data, which is its main advantage. A fresh tenant gives a clean start but is a full [email migration](/blog/business-email-migration-checklist/) project.

## The defederation sequence

The outline below shows the dependencies. Read it as a planning aid rather than a script, because tenant details differ.

1. **Inventory the tenant.** Record users, licences, shared mailboxes, groups, domains, and any apps that sign in with Microsoft accounts.
2. **Confirm a Global Administrator you control.** You need a working Global Administrator account in the tenant that does not depend on GoDaddy's login, typically an `onmicrosoft.com` account.
3. **Buy replacement licences.** Purchase Microsoft 365 licences directly from Microsoft (or from another provider) for every user, and assign them alongside the existing ones.
4. **Convert the domain from federated to managed.** This removes GoDaddy's sign-in from the domain. Administrators typically do this with Microsoft Graph PowerShell ([`Update-MgDomain`](https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/update-mgdomain) with a managed authentication type).
5. **Set new passwords and MFA.** Users who signed in through GoDaddy need a cloud password. Plan how each person receives a temporary password and registers MFA.
6. **Remove GoDaddy's licences and partner access.** Only after new licences are assigned and users can sign in, cancel the GoDaddy subscription and review partner relationships in the admin center.
7. **Verify.** Test sign-in, Outlook on desktop and mobile, shared mailboxes, mail flow in both directions and any connected apps.

DNS for mail (MX, SPF, autodiscover) usually stays pointed at Microsoft because the mailboxes do not move. Check it anyway, especially if GoDaddy also hosts your DNS.

## What users will notice

- A new sign-in page and a one-time password change
- Outlook and mobile apps may ask them to sign in again
- MFA registration if it was not already in place

Schedule the sign-in change for a quiet period, brief staff in advance, and have someone available to help on the first morning.

## Risks to plan for

| Risk                                          | How to reduce it                                                   |
| --------------------------------------------- | ------------------------------------------------------------------ |
| Mailboxes lose their licence                  | Assign the replacement licences before cancelling GoDaddy's        |
| Users locked out after the domain conversion  | Prepare passwords and a communication plan before converting       |
| No admin access once GoDaddy is removed       | Test the Global Administrator account first, and keep a second one |
| Hidden dependencies (scanners, apps, devices) | Inventory everything that signs in or sends mail                   |

## Common questions

### Will I lose emails when defederating from GoDaddy?

Defederation keeps mailboxes in the same tenant, so mail is not copied or moved. The main data risk is a mailbox becoming unlicensed, which is why licence order matters.

### How long does GoDaddy defederation take?

The technical change is usually short; preparation, user communication and testing take most of the time. The schedule depends on user count and how many apps depend on the tenant.

### Do I need to change my MX records?

Usually not, because mail stays in Microsoft 365. Confirm your DNS records after the change.

### Can I do this myself?

An experienced Microsoft 365 administrator can. If you are unsure about PowerShell, licensing or the sign-in change, get help: a mistake can lock the whole team out of email.

## Get help leaving GoDaddy-managed Microsoft 365

IT Support Bee handles GoDaddy defederation as part of [email migration services](/services/email-migration/), including licence planning, the sign-in change and post-change testing. Email **hello@itsupportbee.com** with your user count, current GoDaddy plan and preferred timing, or [book a call](/contact/). Do not send passwords.
