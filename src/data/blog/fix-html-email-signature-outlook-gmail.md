---
title: "Fix HTML Email Signature Issues: 7 Proven Fixes for Outlook and Gmail"
metaTitle: "Fix HTML Email Signatures in Outlook & Gmail"
description: "Broken logos, collapsed layouts, Times New Roman and missing signatures on replies: seven tested fixes for HTML email signatures in Outlook and Gmail."
pubDate: 2026-10-10
author: "Mushfiqur Rahman"
category: "IT Support"
image: "/images/html-email-signature-fixes.jpg"
imageAlt: "Card listing three HTML email signature fixes: tables, inline CSS and hosted images"
---

Most HTML email signature problems come from one fact: **classic Outlook for Windows renders email with the Microsoft Word engine, not a browser**, and **Gmail** rewrites much of the code you paste into it. Build the signature with tables and inline CSS, host images over HTTPS with fixed width and height, use web-safe fonts, and deploy it centrally. That fixes broken logos, collapsed layouts, wrong fonts and signatures that vanish on replies.

A signature looks like decoration until it breaks. Then every email shows a red X where the logo should be, a phone number in Times New Roman, or two columns stacked into a mess. If you run a **Microsoft 365** or **Google Workspace** tenant, that is a brand problem repeated on every message your team sends.

## Why HTML signatures break

Four concepts explain almost every failure.

- **Rendering engine:** Classic **Outlook for Windows** uses Word's engine, which ignores `float`, `flexbox`, `max-width`, background images and most margins on `div` elements.
- **Inline CSS:** Styles written on each element (`style="..."`). Many clients drop `<style>` blocks.
- **Hosted vs. embedded images:** A hosted image loads from a public HTTPS URL. An embedded image travels as an attachment, which is why recipients see `image001.png` on every email.
- **Client-side vs. server-side:** Client-side signatures live in each mail app. Server-side signatures are added by **Exchange Online** or Gmail routing as mail leaves your domain.

Here are the fixes, in the order I apply them when auditing a client's tenant.

## Fix 1: Rebuild the layout with tables, not divs

Word's engine handles `<table>` layouts reliably and treats `div` layouts as suggestions.

1. Use one outer `<table>` with `cellpadding="0"`, `cellspacing="0"` and `border="0"`.
2. Put the logo in one `<td>` and the text in another. Set `width` as an HTML attribute, not only in CSS.
3. Use `padding` on `<td>` elements for spacing. Avoid margins.
4. Keep nesting to two levels at most.

```html
<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
  <tr>
    <td width="90" valign="top" style="padding:0 14px 0 0;">
      <img src="https://example.com/sig/logo.png" width="80" height="80"
           alt="Company logo" style="display:block;border:0;">
    </td>
    <td valign="top" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:#1f1f1f;">
      <strong>Jane Doe</strong><br>
      Operations Manager<br>
      <a href="tel:+15555550100" style="color:#1f1f1f;text-decoration:none;">+1 555 555 0100</a>
    </td>
  </tr>
</table>
```

## Fix 2: Inline every style and use web-safe fonts

When Outlook cannot load a font, it falls back to **Times New Roman**. Web fonts loaded with `@font-face` are unreliable in Outlook signatures.

- Declare a full font stack on every text cell: `font-family:Arial,Helvetica,sans-serif;`
- Stick to **Arial**, **Helvetica**, **Verdana**, **Georgia**, **Tahoma** or **Segoe UI**.
- Set `font-size` and `line-height` in pixels on each cell so the signature does not inherit the user's compose defaults.
- Delete the `<head>` and `<style>` block. If a style is not inline, assume it is gone.

## Fix 3: Host images over HTTPS and lock their dimensions

This solves the most common complaint: missing, oversized or attached logos.

1. **Host images publicly over HTTPS** on your domain or a CDN. Never link to a private SharePoint, OneDrive or Google Drive file; recipients cannot load it.
2. **Set `width` and `height` attributes** on every `<img>`. Without them, Outlook on Windows with display scaling at 125% or 150% can enlarge the image.
3. **Export at twice the display size.** A logo shown at 80 × 80 px should be a 160 × 160 px file, with the attributes still set to 80.
4. **Use PNG or JPG.** Gmail does not display SVG, and base64 images are often stripped.
5. **Add `style="display:block;border:0;"`** to remove gaps and blue link borders around images.
6. **Write alt text.** Outlook often blocks external images until the recipient clicks "Download pictures".

## Fix 4: Install the signature in Outlook correctly

Pasting raw HTML into Outlook's signature box does not work, and storage depends on which Outlook you run.

### Classic Outlook for Windows

1. Open the HTML file in a browser, press **Ctrl+A**, then **Ctrl+C**.
2. Go to **File > Options > Mail > Signatures**, create a signature and paste.
3. For precise control, edit the `.htm` file in `%APPDATA%\Microsoft\Signatures`, and update the `.rtf` and `.txt` versions beside it.

### New Outlook and Outlook on the web

These store signatures in the **Microsoft 365** mailbox through **roaming signatures**. That is why desktop and web can show different signatures: one copy is local, the other is in the cloud. Set it in **Settings > Account > Signatures**, then confirm classic Outlook picks it up.

### Set the compose format to HTML

In **File > Options > Mail > Compose messages**, choose **HTML**. Plain text strips images and links, and Outlook switches to plain text when you reply to a plain-text message.

## Fix 5: Install the signature in Gmail without breaking it

- **Gmail signatures are limited to 10,000 characters**, including the HTML behind them. If Gmail says "Signature is too long", remove repeated styles and shorten tracking links.
- **You cannot paste HTML code into Gmail's editor.** Open the file in a browser, copy the rendered result and paste it into **Settings > See all settings > General > Signature**.
- Under **Signature defaults**, choose whether the signature appears on new messages and replies.
- Tick the option to insert the signature before quoted text, so it does not sink below a long thread.
- Send a test to an Outlook mailbox. A signature that looks right in Gmail can still break in Outlook.

## Fix 6: Design for dark mode and mobile

Outlook, Apple Mail and the Gmail apps can invert colors in dark mode, so a dark logo on a transparent background can disappear.

- **Give logos a light background or a thin light outline.**
- **Use dark grey (`#1f1f1f`) instead of pure black**, then check the result in both modes.
- **Keep the total width at 600 px or less.**
- **Use `tel:` links** for phone numbers so they are tappable on mobile.
- **Limit social icons to two or three.** Each one is another image and more characters toward Gmail's limit.

## Fix 7: Enforce signatures centrally

Client-side signatures depend on each device. A new laptop or phone without the signature sends unbranded mail. For teams, central management is the reliable approach.

### Microsoft 365: mail flow rules

In the **Exchange admin center**, go to **Mail flow > Rules** and create a rule that applies a disclaimer. It can insert HTML with fields such as `%%DisplayName%%` and `%%Title%%` pulled from **Microsoft Entra ID**.

```text
Rule:     Apply company signature
Apply if: Sender is located Inside the organization
          AND recipient is located Outside the organization
Do:       Apply a disclaimer > Append
          HTML: <table>...%%DisplayName%%...%%Title%%...</table>
          Fallback action: Wrap
Except:   Subject or body matches "SIG-OFF"
```

Know the limits:

- The signature is appended at the bottom of the message, below quoted text in long threads.
- Senders do not see it while composing.
- Directory data must be accurate. A blank job title in Entra ID becomes a blank line in every signature.

### Google Workspace: append footer

In the **Google Admin console**, go to **Apps > Google Workspace > Gmail > Compliance > Append footer**. It adds the same footer for an organizational unit, which suits legal disclaimers but not personal signatures. For per-user signatures, set them through the **Gmail API** or a signature management tool.

### Roll it out safely

1. Pilot with one Outlook for Windows user, one Mac user, one Gmail user and one phone.
2. Send tests to external Gmail, Outlook.com and Yahoo mailboxes.
3. Keep the previous HTML file so you can roll back in minutes.

Signature changes do not touch mail routing or DNS, so a tested rollout does not interrupt mail delivery.

## Common questions

### Why does my signature look fine in Gmail but broken in Outlook?

Classic Outlook for Windows renders HTML with the Word engine, which ignores most modern CSS. Rebuild with tables, inline styles, web-safe fonts and fixed image sizes.

### Why are my signature images showing as attachments?

They are embedded instead of hosted. Host them at a public HTTPS URL and reference them with an `<img src>` tag.

### Why is my Outlook signature image too large?

Windows display scaling enlarges images without explicit `width` and `height` attributes. Add both and export the file at twice that size.

### Should a business use client-side or server-side signatures?

For one person, client-side is fine. For a team, server-side rules in Microsoft 365, or central tooling in Google Workspace, keep every message consistent across devices.

## Why this matters for your business

A signature that renders the same in Outlook, Gmail and on a phone shows that your systems are maintained. Tables and inline CSS fix layout. Hosted images with fixed dimensions fix logos. Central management keeps it fixed when a new device or new hire joins.

If mail is also landing in junk, check [why business emails go to spam](/blog/business-emails-going-to-spam/) and your [SPF, DKIM and DMARC setup](/blog/spf-dkim-dmarc-setup-small-business/). A clean signature does not fix authentication, and authentication does not fix broken HTML.

## Book a strategy call

Is a broken signature one of several Microsoft 365 or Google Workspace problems? IT Support Bee can audit the tenant, standardise signatures on every device, and set up server-side rules with a tested rollback plan. Email **hello@itsupportbee.com** or [book a strategy call at itsupportbee.com/contact](https://itsupportbee.com/contact/) to bulletproof your email infrastructure.

## References

- [Google: Create a Gmail signature](https://support.google.com/mail/answer/8395)
- [Google: Set up Google Workspace user signatures in Gmail](https://support.google.com/a/answer/176652)
- [Microsoft: Outlook roaming signatures](https://support.microsoft.com/en-us/outlook/outlook-roaming-signatures)
- [Microsoft: Signatures are not syncing between Outlook desktop and Outlook on the web](https://support.microsoft.com/en-us/support/known-issues/signatures-are-not-syncing-between-outlook-desktop-and-outlook-web-app)
- [Microsoft: Organization-wide disclaimers and signatures in Exchange Online](https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/disclaimers-signatures-footers-or-headers)
