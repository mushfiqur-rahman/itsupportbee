---
title: "Shared Mailbox, Group or Alias: How to Set Up info@ and sales@"
metaTitle: "Shared Mailbox vs Group vs Alias | IT Support Bee"
description: "Decide whether info@, sales@ and support@ should be a shared mailbox, a group or an alias in Microsoft 365 or Google Workspace, without paying for extra users."
pubDate: 2026-12-01
author: "Mushfiqur Rahman"
category: "IT Support"
image: "/blog/shared-mailbox-vs-google-group-vs-alias.png"
imageAlt: "Card comparing a shared mailbox, a group and an alias for team email addresses"
---

Use an **alias** when one person should receive a second address, a **group** (distribution list or Google Group) when several people should each get a copy, and a **shared mailbox** or **collaborative inbox** when a team needs to work from one inbox, see who replied and send as the shared address. Avoid creating a full paid user account with a shared password for addresses like info@: it costs a licence, cannot be protected properly with MFA and leaves no record of who did what.

This guide is for small businesses setting up team addresses in Microsoft 365 or Google Workspace.

## Quick decision table

| You need…                                                     | Use                                                            |
| ------------------------------------------------------------- | -------------------------------------------------------------- |
| One person receives mail for a second address                 | Alias (Google: alternate email address; Microsoft: email alias) |
| Several people each get their own copy                        | Distribution list / Microsoft 365 group, or Google Group       |
| A team works one inbox and replies as info@                   | Microsoft 365 shared mailbox, or Google Group as a Collaborative Inbox |
| An address that external systems log into (e.g. a scanner)    | A dedicated, properly secured account or app-specific relay setup |

## Option 1: alias

An alias delivers mail for an extra address straight into an existing user's mailbox. It costs nothing and suits a sole trader or a small team where one person owns that channel, for example accounts@ going to the bookkeeper.

**Limits:** only one person sees the mail, and replies come from their main address unless send-as is configured.

## Option 2: group or distribution list

A group sends each member their own copy. Good for announcements and for addresses where any member can answer, such as team@.

**Limits:** two people can reply to the same customer without knowing, because each works from a private copy. There is no shared "handled" status.

In Google Workspace, a Google Group can also keep a web archive and allow members to post as the group. See [Google: get started managing groups](https://knowledge.workspace.google.com/admin/groups/get-started-managing-groups-for-an-organization).

## Option 3: shared mailbox or collaborative inbox

This is the right choice for customer-facing addresses such as info@, sales@ and support@.

- **Microsoft 365 shared mailbox:** members open it alongside their own mailbox in Outlook, with permissions such as Full Access and Send As. Shared mailboxes do not need a licence below the documented size limit and are accessed through each person's own account. See [Microsoft: About shared mailboxes](https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes).
- **Google Workspace Collaborative Inbox:** a Google Group set up so members can assign conversations, mark them resolved and reply as the group. See [Google: Use a group as a Collaborative Inbox](https://support.google.com/a/users/answer/167430).

Because staff use their own MFA-protected sign-in, you can see who replied and remove a leaver's access without changing a shared password.

## What not to do

| Common setup                                   | Problem                                                      |
| ---------------------------------------------- | ------------------------------------------------------------ |
| A paid user account called info@ with a shared password | Extra licence cost, no MFA per person, no accountability    |
| Forwarding info@ to someone's personal Gmail   | Business data leaves your control; forwarding can hurt deliverability |
| Everyone on a group replying to customers      | Duplicate or missed replies                                  |
| Leaving a former employee as the only member   | Customer mail goes unanswered                                |

## Set it up well

1. List each team address and who should read, reply and manage it.
2. Pick the option from the table for each address.
3. Grant access to people, not shared passwords.
4. Make sure replies from the shared address are authenticated by your domain's [SPF, DKIM and DMARC](/blog/spf-dkim-dmarc-setup-small-business/).
5. Add these addresses to your onboarding and [offboarding checklist](/blog/google-workspace-offboarding-checklist/) so membership stays current.

## Common questions

### Does a shared mailbox need a licence in Microsoft 365?

Not usually. Shared mailboxes are free within Microsoft's size limit; they need a licence if they exceed it, need an archive or hold in some cases, or if someone signs in to them directly. Check Microsoft's current shared mailbox documentation for your plan.

### Can I reply as info@ from my own mailbox?

Yes, once you have Send As permission on the shared mailbox (Microsoft 365) or the group allows members to post as the group (Google Workspace).

### How many aliases can one user have?

Both platforms allow several aliases per user, up to a published limit. For many team addresses, a group or shared mailbox is easier to manage.

### Should I convert an ex-employee's mailbox to a shared mailbox?

In Microsoft 365 this is a common way to keep their mail accessible to a successor without a licence. Follow your [offboarding process](/blog/microsoft-365-employee-offboarding-checklist/) first.

## Get your team addresses organized

IT Support Bee sets up shared mailboxes, groups and permissions as part of [Microsoft 365 management](/services/microsoft-365-management/) and [Google Workspace management](/services/workspace-management/). Email **hello@itsupportbee.com** with your team addresses and who uses each, or [book a call](/contact/).
