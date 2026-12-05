---
title: "Small Business IT Setup Checklist: Domain, Email, Microsoft 365 or Google Workspace"
metaTitle: "Small Business IT Setup Checklist | IT Support Bee"
description: "Set up small business IT in the right order: domain and DNS, Microsoft 365 or Google Workspace email, accounts with MFA, shared files and device security."
pubDate: 2026-12-02
author: "Mushfiqur Rahman"
category: "IT Support"
image: "/blog/small-business-it-setup-checklist.png"
imageAlt: "Card listing the small business IT setup order: domain, email, accounts"
---

Small business IT setup comes down to five things, done in this order: **a domain you control**, **business email on Microsoft 365 or Google Workspace**, **one account per person with MFA**, **company-owned shared storage**, and **a security baseline for every device**. Get the order right and each step builds on the last. Get it wrong and you end up redoing DNS, chasing files in ex-employees' drives, or locked out of your own admin console.

I'm Mushfiqur Rahman, and I set up and fix Microsoft 365 and Google Workspace environments for small teams. This checklist is the sequence I use for a team of 1–50 people with no office server.

## Why the Setup Order Matters

Your IT stack is a chain of dependencies:

- **Email** needs DNS records on your domain.
- **User accounts** live on your email platform.
- **File permissions** are granted to those accounts and groups.
- **Devices** sign in with those accounts.

Skip a step and the next one is built on sand. The most common example: staff save work to personal drives before shared drives exist, so the files belong to whoever created them, not the business.

| Step | Set up                             | Depends on          |
| ---- | ---------------------------------- | ------------------- |
| 1    | Domain registrar and DNS           | Nothing             |
| 2    | Microsoft 365 or Google Workspace  | DNS                 |
| 3    | User accounts, admin roles and MFA | The email platform  |
| 4    | Shared drives or SharePoint sites  | Accounts and groups |
| 5    | Device security and management     | Accounts            |

## Key Terms in Plain English

- **DNS (Domain Name System):** the public records that tell the internet where your email and website live.
- **MX record:** the DNS record that routes incoming email to your provider.
- **SPF, DKIM and DMARC:** three DNS records that prove your email is really from you, so it lands in the inbox instead of spam.
- **MFA (multi-factor authentication):** a second sign-in step, such as an app approval, on top of the password.
- **MDM (mobile device management):** software such as **Microsoft Intune** that enforces security settings on laptops and phones.

## The Small Business IT Setup Checklist

### 1. Lock Down Your Domain and DNS

Your domain is the root of everything. Lose control of it and you lose control of your email.

1. Register the domain in the **business's name**, on a registrar account the business owns. Never leave it in a freelancer's or web designer's personal account.
2. Turn on **two-step sign-in**, **auto-renew** and **transfer lock** at the registrar.
3. Decide where **DNS** is hosted: the registrar, a provider such as **Cloudflare**, or your web host. Write it down.
4. Give a second trusted person access, so one departure never locks the business out.

If your domain and **Microsoft 365** came bundled from GoDaddy, read [GoDaddy Microsoft 365 defederation](/blog/godaddy-microsoft-365-defederation/) before you change anything.

### 2. Set Up Business Email on Microsoft 365 or Google Workspace

Pick one platform for email, calendars and files:

- **Microsoft 365:** best if your team lives in desktop **Word**, **Excel** and **Outlook**, or needs **Intune** device management. Business plans cover up to 300 users.
- **Google Workspace:** best if your team works mostly in the browser and shares files constantly.

Not sure? See the [Google Workspace vs Microsoft 365 comparison](/blog/google-workspace-vs-microsoft-365-small-business/).

Then connect your domain:

1. **Verify the domain** with the TXT record your provider gives you.
2. **Publish the MX records.** Google Workspace uses a single MX record ([Google's MX values](https://support.google.com/a/answer/174125)). Microsoft 365 uses a host ending in `mail.protection.outlook.com` ([Microsoft's DNS guide](https://learn.microsoft.com/en-us/microsoft-365/admin/get-help-with-domains/create-dns-records-at-any-dns-hosting-provider)). Delete MX records left over from an old provider.
3. **Authenticate outgoing mail.** Since February 2024, Google has required **SPF** or **DKIM** from everyone sending to Gmail, and **DMARC** from bulk senders ([Google's sender guidelines](https://support.google.com/a/answer/81126)).
4. **Create shared addresses** such as info@ and sales@ as groups or shared mailboxes, not paid users. See [shared mailbox, group or alias](/blog/shared-mailbox-vs-google-group-vs-alias/).

A typical starting set for Google Workspace looks like this. Replace `example.com` with your domain, and copy the exact values from your provider's admin console:

```
example.com.          MX   1   smtp.google.com.
example.com.          TXT  "v=spf1 include:_spf.google.com ~all"
_dmarc.example.com.   TXT  "v=DMARC1; p=none; rua=mailto:dmarc@example.com"
```

Start DMARC at `p=none` to monitor, then tighten it to `quarantine` or `reject` once the reports are clean. DKIM is generated in the admin console and published as a separate TXT record. The full sequence is in [how to set up SPF, DKIM and DMARC](/blog/spf-dkim-dmarc-setup-small-business/).

Moving from an existing provider? Follow the [business email migration checklist](/blog/business-email-migration-checklist/) instead, so the cutover is planned and mail keeps flowing.

### 3. Create One Account per Person, Protected by MFA

- **One person, one account**, named consistently (firstname@). Shared logins make it impossible to remove one person's access.
- **Two admin accounts**, separate from everyday mailboxes, so a lost phone never leaves you without admin access.
- **MFA for everyone**, admins first. Microsoft reports that MFA can block more than **99.2%** of account compromise attacks ([Microsoft Learn](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks)), and [CISA](https://www.cisa.gov/MFA) recommends it for every organization.
- **A lost-phone recovery process**, agreed before you enforce MFA. See [how to roll out MFA without locking people out](/blog/mfa-rollout-small-business/).

### 4. Store Files Where the Company Owns Them

- Use **shared drives** in Google Workspace or **SharePoint and Teams sites** in Microsoft 365, not personal My Drive or **OneDrive** folders.
- Grant access to **groups**, not individuals.
- Set the default sharing link to **people in your organization**.
- Decide on backup. Recycle bins and version history have time limits; [Microsoft 365 and Google Workspace backup](/blog/microsoft-365-google-workspace-backup/) explains where they stop.

### 5. Set a Security Baseline for Every Device

- **Full-disk encryption:** **BitLocker** on Windows, **FileVault** on Mac.
- **Screen lock** and **automatic updates** for the operating system and browser.
- **Built-in protection** such as **Microsoft Defender**.
- **Remote sign-out** for lost devices.

For company-owned devices, enforce the baseline with **Microsoft Intune** (included in Microsoft 365 Business Premium) or Google Workspace endpoint management, instead of trusting a checklist.

## Test Everything Before Go-Live

Test as a normal user, not only as an admin:

| Check          | How to test                                                    |
| -------------- | -------------------------------------------------------------- |
| Mail delivery  | Send to and from external Gmail and Outlook.com addresses      |
| Authentication | Open a message's headers and confirm SPF, DKIM and DMARC pass  |
| MFA            | Sign in from a new browser and complete the second step        |
| File access    | Open, edit and share a file from the team location             |
| Lost device    | Sign a test device out remotely and confirm mail stops syncing |

The setup is done when every check passes, not when the accounts exist.

## IT Setup Questions

### What IT does a small business need to start?

A domain you own, business email on Microsoft 365 or Google Workspace, one account per person with MFA, shared company storage, and basic device security.

### Should a small business choose Microsoft 365 or Google Workspace?

Choose Microsoft 365 for desktop Office apps and Intune device management. Choose Google Workspace for browser-first work and simple sharing. Both handle business email well.

### Do I need an IT company to set this up?

Not always. A confident owner can follow this checklist. Get help with DNS and email authentication, migrations or device management, because a mistake there stops email or locks people out.

## Conclusion

Good small business IT is a sequence: domain, email, accounts, files, devices, then testing. Done in that order, it gives you email that reaches the inbox, accounts you can secure and remove, files that stay with the business, and devices you can trust. Teams that build this foundation from day one avoid an expensive clean-up later.

**Want it set up right the first time?** [Book a strategy call](https://itsupportbee.com/contact/) and I'll plan your domain, email, security and device setup with you. You can also email **hello@itsupportbee.com** with your team size, preferred platform and where your domain is registered. Please don't send passwords.
