---
title: "Google Workspace Offboarding Checklist for Departing Employees"
metaTitle: "Google Workspace Offboarding Checklist | IT Support Bee"
description: "Offboard a Google Workspace user safely: secure the account, transfer Drive files and email, handle shared resources and decide when to suspend or delete."
pubDate: 2026-12-01
author: "Mushfiqur Rahman"
category: "IT Support"
image: "/blog/google-workspace-offboarding-checklist.png"
imageAlt: "Checklist card for offboarding a user from Google Workspace"
---

To offboard a Google Workspace user, first secure the account (reset the password, sign out sessions and remove recovery options), then transfer their Drive files and needed email to an owner, route new mail to a colleague, and only delete the account once you have confirmed nothing else depends on it. Deleting a user too early can remove files the business still needs.

This checklist is for administrators and office managers in small businesses. It complements the [Microsoft 365 offboarding checklist](/blog/microsoft-365-employee-offboarding-checklist/). Adjust it for your edition, retention policies and legal requirements.

## Before the last day

- Agree the departure date and time access must end.
- Name a **handover owner** for files, email and calendars.
- List shared drives, Google Groups, calendars, and third-party apps the person uses with "Sign in with Google".
- Check whether the person owns anything business-critical: Google Sites, Forms, Looker Studio reports, or Apps Script automations.

## On the last day: secure the account

1. **Reset the password** and **sign the user out** of all sessions from the Admin console.
2. **Remove recovery email and phone**, and review 2-Step Verification settings.
3. **Revoke app passwords and third-party app access** for the user.
4. **Wipe or remove company data from mobile devices** if they used phones or tablets with work accounts.
5. Decide whether to **suspend** the user. Suspension blocks sign-in while keeping data; see [Google: Suspend a user](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily). Check how your plan bills suspended users before leaving accounts suspended long term.

## Preserve files and email

| Resource           | Recommended action                                                                 |
| ------------------ | ---------------------------------------------------------------------------------- |
| My Drive files     | Transfer ownership to the handover owner ([Google: Transfer Drive files](https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin)) |
| Shared drive files | Already owned by the organization; review membership                               |
| Email history      | Give the successor access, export, or keep under Vault retention if your edition includes it |
| New incoming mail  | Add the address as an alias to a colleague or a group, or set a routing rule       |
| Calendar events    | Transfer or cancel recurring meetings the person organized                         |
| Groups             | Remove from groups; replace if they were the only owner                            |

Moving files into a **shared drive** during handover reduces the risk next time, because shared drive content belongs to the organization rather than one person.

[Google Vault](https://knowledge.workspace.google.com/vault/getting-started/vault-overview) helps with retention and eDiscovery but is not a general backup tool; see [do Microsoft 365 and Google Workspace need backup?](/blog/microsoft-365-google-workspace-backup/).

## Deleting the account

When deleting a user, Google's admin console offers to transfer Drive and other data to another user as part of the deletion. See [Google: Delete a user](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization). Before you confirm:

- Transfers have completed and the successor can open the files.
- Mail routing for the old address is in place.
- No automations, forms or integrations run under the account.
- Any retention or legal hold requirements are met.

Deleted users can only be restored for a limited period, so treat deletion as the final step.

## Outside Google Workspace

Offboarding often fails in other systems:

- Accounting, CRM, social media and domain registrar logins
- Shared passwords in a password manager
- Company laptop return and wipe
- Payroll and building access

Keep one offboarding record with every item, an owner and the date it was completed.

## Common questions

### Should I suspend or delete a departing user?

Suspend first so sign-in is blocked while you transfer data and confirm nothing breaks. Delete once handover is complete, and keep the business need for their data in mind.

### How do I keep receiving emails sent to a former employee?

After the user is deleted, add their address as an alias to a colleague or a group so mail keeps arriving. Tell customers the new contact where appropriate.

### What happens to Google Drive files when a user is deleted?

Files the user owned in My Drive are deleted unless you transfer them. Files in shared drives stay with the organization.

### Does a suspended user still need a licence?

It depends on your plan and how it is billed. Check the billing rules for suspended users before leaving accounts suspended for months.

## Get help with offboarding

IT Support Bee handles Google Workspace onboarding and offboarding as part of [Google Workspace management](/services/workspace-management/). Email **hello@itsupportbee.com** with the departure date and what needs handing over, or [book a call](/contact/).
