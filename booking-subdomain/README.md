# book.<domain> - booking subdomain

Upload the contents of this folder to the subdomain's document root.

## Files

Upload the `site/` folder only - the files below it become the live page.
This README stays out of the upload so it is not published.
- `index.html` - full-screen wrapper around the SalonOx booking page
- `favicon.png` - same emblem as the main site

## Before uploading
In `index.html`, replace `PASTE-SALONOX-BOOKING-LINK-HERE` with the salon's
SalonOx booking link, with **no trailing slash**. Example:
`var base = "https://zahrat-al-batul.salonox.com";`

## Hosting steps (needs cPanel / DNS access)
1. cPanel > Domains (or Subdomains): create `book.<domain>` with its own empty
   document root, e.g. `/home/<user>/book.<domain>`. Do not reuse `public_html`.
2. If DNS is managed outside the hosting (Cloudflare, registrar, etc.), add a
   single record for `book` pointing at the hosting server
   (A record -> server IP, or CNAME -> the main domain). Change nothing else:
   no nameserver edits, no touching existing A/MX/TXT records.
3. SSL/TLS Status > Run AutoSSL (or Let's Encrypt) and confirm the certificate
   covers `book.<domain>`.
4. Upload `index.html` and `favicon.png` into that document root.

## Test on a phone
- `https://book.<domain>` loads the booking page, padlock shown, no mixed-content warning.
- A test booking reaches the confirmation screen.
- Home service: the location/geolocation button prompts and works.
- Online payment: the payment page opens and returns to the confirmation.
- Main website still loads and email still sends/receives.

## If the page loads blank
SalonOx may send `X-Frame-Options: DENY` or a restrictive
`Content-Security-Policy: frame-ancestors`, which blocks embedding. Check the
browser console. If so, ask SalonOx to allow `book.<domain>` as a frame
ancestor; otherwise the subdomain has to redirect
(`<meta http-equiv="refresh">` or a 301) instead of iframing.
