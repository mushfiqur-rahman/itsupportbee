/**
 * Contact form settings.
 *
 * The Turnstile SITE key is public (it is printed in the page HTML), so it is
 * safe to keep here. The SECRET key and the SMTP password are NOT in this
 * repository: they live in a config file outside public_html on Hostinger
 * (see docs/contact-form-setup.md).
 *
 * Until the real site key is set, Cloudflare's test key is used. It always
 * shows a passing widget, but the server rejects its tokens once the real
 * secret is configured, so no mail is sent with the test key in production.
 */
const TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA";

export const turnstileSiteKey: string =
  import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || TURNSTILE_TEST_SITE_KEY;

export const contactEndpoint = "/api/contact.php";

export const contactTopics = [
  { value: "email-migration", label: "Email migration" },
  { value: "spam-deliverability", label: "Email going to spam" },
  { value: "m365-workspace", label: "Microsoft 365 or Google Workspace" },
  { value: "it-support", label: "Ongoing IT support" },
  { value: "other", label: "Something else" },
] as const;
