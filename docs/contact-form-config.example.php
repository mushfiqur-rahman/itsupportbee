<?php
// Copy this file to the server, OUTSIDE public_html:
//   /home/<your-user>/domains/itsupportbee.com/private/contact-form-config.php
// Fill in the two secrets below. Never commit the filled-in copy.
return [
    // Cloudflare dashboard > Turnstile > your widget > Secret key
    'turnstile_secret' => 'PASTE_TURNSTILE_SECRET_KEY',

    // Hostinger email (hPanel > Emails > support@itsupportbee.com)
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,            // 465 = SSL. Use 587 for STARTTLS.
    'smtp_user' => 'support@itsupportbee.com',
    'smtp_pass' => 'PASTE_SUPPORT_MAILBOX_PASSWORD',

    'mail_from' => 'support@itsupportbee.com',
    'mail_from_name' => 'IT Support Bee website',
    'mail_to' => 'hello@itsupportbee.com',

    // Hosts the form may be posted from (and Turnstile hostnames).
    'allowed_hosts' => ['itsupportbee.com', 'www.itsupportbee.com'],
];
