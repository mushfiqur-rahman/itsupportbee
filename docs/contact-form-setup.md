# Contact form: setup outside the code

The form on `/contact/` posts to `/api/contact.php`. That PHP file checks
Cloudflare Turnstile, then sends the message through Hostinger SMTP **from
support@itsupportbee.com to hello@itsupportbee.com**, with Reply-To set to the
visitor, so you can press Reply and answer them.

No secret is in the repository. You do these steps once.

## 1. Create the Turnstile widget (Cloudflare, free)

1. Sign in at https://dash.cloudflare.com (a free account is enough; the domain
   does not need to use Cloudflare DNS).
2. Open **Turnstile** in the left menu, then **Add widget**.
3. Widget name: `itsupportbee contact form`.
4. Hostnames: add `itsupportbee.com` and `www.itsupportbee.com`.
5. Widget mode: **Managed**. Leave pre-clearance off.
6. Click **Create**. Copy the **Site key** and the **Secret key**.

## 2. Give the site key to the site

The site key is public (it shows in the page HTML), so it can live in the code.
Do one of these:

- Send the site key in the project thread and it gets committed to
  `src/data/contact.ts`, or
- In hPanel, open the website's deployment settings, add the build environment
  variable `PUBLIC_TURNSTILE_SITE_KEY` with the site key, and redeploy.

Until this is done the page shows Cloudflare's test widget, and the server
rejects every test token once step 4 is done. No mail is sent with the test key.

## 3. Get the support@ mailbox password

hPanel → **Emails** → itsupportbee.com → **support@itsupportbee.com**. If you
do not know the password, change it there. SMTP server is `smtp.hostinger.com`,
port `465` (SSL).

## 4. Put the secrets in a private config file on the server

1. hPanel → **Files** → **File Manager**.
2. Open `domains/itsupportbee.com/`. You see `public_html` there.
3. Next to `public_html` (not inside it), create a folder named `private`.
4. In `private`, create a file named `contact-form-config.php` and paste the
   content of `docs/contact-form-config.example.php` from this repository.
5. Replace `PASTE_TURNSTILE_SECRET_KEY` with the Turnstile secret key and
   `PASTE_SUPPORT_MAILBOX_PASSWORD` with the support@ password. Save.
6. Optional: set the file permission to `600`.

The final path is
`/home/<your-user>/domains/itsupportbee.com/private/contact-form-config.php`.
Because it is outside `public_html`, a redeploy does not delete it and a browser
cannot download it.

If your web root is somewhere else, put the file in a `private` folder next to
the web root, or set the environment variable `CONTACT_FORM_CONFIG` to the full
path of the file.

## 5. Test after the pull request is merged and deployed

1. Open https://itsupportbee.com/api/contact.php in a browser.
   - **Good:** you land back on the contact page (PHP is running).
   - **Bad:** you see PHP code, a download, or a 404. PHP is not served by this
     deploy. Say so in the thread: the handler then moves to a Node.js endpoint.
2. Fill in the form on https://itsupportbee.com/contact/ and send it.
3. Check the hello@itsupportbee.com inbox (and spam). Press **Reply** and check
   that the reply goes to the visitor's address.
4. If the page says "The form is not available right now", the config file is
   missing or has an empty value. If it says "could not be sent just now", the
   SMTP password is wrong. Details go to the PHP error log (hPanel →
   Advanced → PHP error logs or `error_log` files), lines start with
   `[contact-form]`. The log never shows the password.

## Built-in protection

- Cloudflare Turnstile, checked on the server (token, hostname and action).
- Honeypot field for simple bots.
- Same-site check on the Origin header.
- 5 messages per IP per 10 minutes.
- Length limits, email validation, and no line breaks allowed in header fields,
  so nobody can add Bcc or other headers.
